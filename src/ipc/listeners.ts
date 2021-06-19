
import { IpcListener } from "@/composables/useIpcMain"
import { sendMessage } from '@/session';
import { collect } from "@/audio";
import { updateAppState } from "@/account";

const CLIENT_MESSAGE_CHANNEL = "post-session-send"
const GET_AUDIO_CHANNEL = "post-audio-collect";
const APP_MOUNT_CHANNEL = "post-app-mount";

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
