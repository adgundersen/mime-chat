
import { IpcListener } from "@/composables/useIpcMain"
import { sendMessage } from '@/session';
import { updateAppState } from "@/account";
import { onNavBar } from "@/window";

const CLIENT_MESSAGE_CHANNEL = "post-session-send"
const APP_MOUNT_CHANNEL = "post-app-mount";
const NAV_BAR_CHANNEL = "post-nav-bar";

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
