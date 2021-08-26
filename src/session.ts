import { Notification } from 'electron';

import UIState from "@/ui";
import { winState } from "@/window";
import { ConnectToPlatform, DisconnectFromPlatform } from "@/io";
import { backgroundMitt, ipcEmit } from "@/composables/useEmitter";
import { InitAudio, TerminateAudio, playback, streamState } from "@/audio";

let processContentId: ReturnType<typeof setInterval>;

const contentQueue: Update[] = [];

const uiState = new UIState();

backgroundMitt.on("ws-message", (payload: string) => 
{
    const message = JSON.parse(payload) as ClientProtocol;

    if (message.header == "init") 
    {
        uiState.set(message.body as Init);
    }
    else
    {
        const update = message.body as Update;

        if (update.notify)
        {
            contentQueue.push(update);
        }
        else
        {
            uiState.update(update);
        }
    }
}
);

/* launch a new session (the main process for authenticated users) */
function LaunchSession(platformKey: string) 
{
    /* connect to the platform */
    ConnectToPlatform(platformKey);

    InitAudio();

    /* Process new content every 100ms */
    processContentId = setInterval(() => 
    {
        if (!streamState.rec || !streamState.pb)
        {
            if (contentQueue.length > 0)
            {
                const update = contentQueue.shift() as Update;

                uiState.update(update);

                if (!winState.focus)
                {
                    new Notification(update.notify as NotifyOptions).show();
                }

                let uid: string;
                let content: Content[];

                if (update.name == "add")
                {
                    const message = update.data as Message;
                    content = message.content;
                    uid = message.uid;
                }
                else
                {
                    const annotation = update.data as Annotation;
                    content = annotation.data as Content[];
                    uid = annotation.uid;
                }

                const audio = content[-1].audio;
                if (audio) playback(audio, uid);
            }
        }
    }, 100);
}

function EndSession()
{
    TerminateAudio();

    DisconnectFromPlatform(1000, 'session-logout');

    clearInterval(processContentId)

    uiState.reset();
}

export { LaunchSession, EndSession };
