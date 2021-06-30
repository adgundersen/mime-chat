
import { IpcListener } from "@/composables/useIpcMain"
import { sendMessage } from '@/session';
import { collect } from "@/audio";
import { updateAppState } from "@/session";
import { onNavBar } from "@/window";

const CLIENT_MESSAGE_CHANNEL = "post-session-send"
const GET_AUDIO_CHANNEL = "post-audio-collect";
const APP_MOUNT_CHANNEL = "post-app-mount";
const NAV_BAR_CHANNEL = "post-nav-bar";
const WINDOW_BLUR_CHANNEL = "post-window-focus";

export const messageListener = new IpcListener<Message>({
    channel: CLIENT_MESSAGE_CHANNEL,
    listenerCallback: sendMessage
});

export const audioChunkListener = new IpcListener<ArrayBuffer>({
    channel: GET_AUDIO_CHANNEL,
    listenerCallback: collect
});

export const appMountListener = new IpcListener<null>({
    channel: APP_MOUNT_CHANNEL,
    listenerCallback: updateAppState
});

export const navBarListener = new IpcListener({
    channel: NAV_BAR_CHANNEL,
    listenerCallback: onNavBar
});


const onWindowFocus: IpcListenerCallback<{ isFocused: boolean }> = (payload) => {
    if (payload.isFocused) {
        console.log('window is focused')
    } else {
        console.log('window is blurred')
    }
}

export const windowFocusListener = new IpcListener({
    channel: WINDOW_BLUR_CHANNEL,
    listenerCallback: onWindowFocus
});
