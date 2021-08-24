import { playback } from "@/audio";
import { onNavBar } from "@/window";
import { sendMessage } from '@/session';
import { setWindowFocus } from '@/store';
import { updateAppState } from "@/account";
import { IpcListener } from "@/composables/useIpcMain"

const CLIENT_MESSAGE_CHANNEL = "post-session-send"
const APP_MOUNT_CHANNEL = "post-app-mount";
const NAV_BAR_CHANNEL = "post-nav-bar";
const POST_WINDOW_FOCUS = 'post-window-focus';
const PLAYBACK_CHANNEL = "post-playback;"

export const messageListener = new IpcListener<Raw | Request>({
    channel: CLIENT_MESSAGE_CHANNEL,
    listenerCallback: sendMessage
});

export const appMountListener = new IpcListener<null>({
    channel: APP_MOUNT_CHANNEL,
    listenerCallback: updateAppState
});

export const navBarListener = new IpcListener({
    channel: NAV_BAR_CHANNEL,
    listenerCallback: onNavBar
});

export const windowFocusListener = new IpcListener<FocusPayload>({
    channel: POST_WINDOW_FOCUS,
    listenerCallback: ({ isFocused }) => setWindowFocus(isFocused)
});

export const playbackListener = new IpcListener({
    channel: PLAYBACK_CHANNEL,
    listenerCallback: playback
});
