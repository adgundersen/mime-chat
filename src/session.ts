
// import useAudio from "@/audio";
import UIState from "@/uiState";
import { config } from "@/config";
import useWebsockets from "./composables/useWebsockets";
import { backgroundMitt, ipcEmit } from "@/composables/useEmitter";
import { Notification } from 'electron';
import { getWindowFocus, getWindowOpen } from './store';

export const CONNECTION_STATUS = {
    connected: 'Connected',
    nominal: 'Nominal',
    reconnecting: 'Reconnecting',
    lost: 'Connection Lost',
};

function showNotification (options: {
    title: string;
    subtitle?: string;
    body: string;
}) {
    new Notification(
        {
            title: options.title,
            subtitle: options.subtitle,
            body: options.body,
        }).show()
}

// UI state
const uiState = new UIState();

// let audio = new Audio();

const onMessageCallback = (payload: string) => {

    if (payload === "CLOSE_AUTH_FAIL") {
        backgroundMitt.emit("close-auth-fail");
        return;
    }

    const message = JSON.parse(payload) as ClientProtocol;

    if (message.header === "init") {
        uiState.set(message.body as Init);
    } else {
        const body = message.body as Update;
        uiState.update(body);

        const isFocused = getWindowFocus();
        const isOpen = getWindowOpen();
        // show notification if window is not active
        if (!isFocused || !isOpen) {
            if (body.name === "add") {
                const data = body.data as Message;
                showNotification({
                    title: 'New Message',
                    subtitle: data.context.text as string,
                    body: data.content[0].text,
                });
            }

        }
    }

}


const connectionStatusCallback = (status: string) => {
    // update icon
    // backgroundMitt.emit("update-icon-status", status);
    ipcEmit('set-connection-status', status);
}

const statusOptions = {
   openMessage: CONNECTION_STATUS.connected,
   pongMessage: CONNECTION_STATUS.nominal,
   closeMessage: CONNECTION_STATUS.reconnecting,
   pingErrorMessage: CONNECTION_STATUS.lost,
}

const { connect, send, close } = useWebsockets(
    onMessageCallback,
    connectionStatusCallback,
    statusOptions
);

export const updateAppUI = (): void => {
    uiState.emit();
}

export function sendMessage(message: Raw | Request): void {
    send(message);
}

/* launch a new session (the main process for authenticated users) */
export function launchSession(platformKey: string) {

    /* connect to the platform */
    connect(config.PLATFORM_URL, platformKey);

    //  initialize the audio streams
    // audio.record();

}

export function endSession() {

    close(1000, 'session-logout');

    uiState.reset();

}

