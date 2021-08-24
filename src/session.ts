import { Notification } from 'electron';

import UIState from "@/uiState";
import { config } from "@/config";
import { updateTray } from "@/tray";
import { getWindowFocus, getWindowOpen } from '@/store';
import useWebsockets from "@/composables/useWebsockets";
import { backgroundMitt, ipcEmit } from "@/composables/useEmitter";
import { initAudio, terminateAudio, playback, getStreamState } from "@/audio";

const contentQueue: Update[] = [];

const uiState = new UIState();

const onMessageCallback = async (payload: string) => 
{
    const message = JSON.parse(payload) as ClientProtocol;

    if (message.header == "init") {
        uiState.set(message.body as Init);
        return;
    }

    if (content) 
    {
        contentQueue.push(message.body)
    } 
    else
    {
        uiState.update(message.body as Update);
    }
}

const statusOptions = { openMessage: 'Connected',
                        pongMessage: 'Nominal',
                        closeMessage: 'Reconnecting',
                        pingErrorMessage: 'Connection Lost' };

const connectionStatusCallback = (status: string) => 
{
    /* Simplify connectionStatus for tray state */
    let connectionStatusSimple = false;
    if (status == statusOptions.pingErrorMessage || statusOptions.closeMessage)
    {
        connectionStatusSimple = true;
    }

    updateTray("disconnect", connectionStatusSimple);

    ipcEmit('set-connection-status', status);
}

const { connect, send, close } = useWebsockets(onMessageCallback, 
    connectionStatusCallback, statusOptions);

export function sendMessage(message: Raw | Request): void 
{
    send(message);
}

let processContentId: ReturnType<typeof setTimeout>;

/* launch a new session (the main process for authenticated users) */
export function launchSession(platformKey: string) 
{
    /* connect to the platform */
    connect(config.PLATFORM_URL, platformKey);

    initAudio();

    processContentId = setInterval(() => 
    {
        if (getStreamState()) 
        {
            if (contentQueue.length > 0)
            {
                const update = contentQueue.shift() as Update;

                /* Update the UI */
                uiState.update(update);

                /* Spawn notification if window not in focus */
                if (!getWindowFocus())
                {
                    new Notification({
                        title: "New Message",
                        subtitle: data.context.text,
                        body: data.content[0].text
                    }).show();
                }

                /* Play audio if audio */
                if (update.data.content[-1].audio)
                {
                    playback(message.audio, message.uid);
                }
            }
        }
    }, 100);
}

export function endSession() 
{
    terminateAudio();

    close(1000, 'session-logout');

    clearInterval(processContentId)

    uiState.reset();
}

