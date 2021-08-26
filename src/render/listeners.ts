
import { IpcRendererListener } from "./composables/useIpcRend"
/*
 * Shared state imports
 * */
import { 
    setMessages, 
    addMessage, 
    updateMessage, 
    deleteMessage,
    animatePlayback 
} from "./shared/messages";
import { setAccount } from "./shared/account";
import { setProfile } from "./shared/profile"; 
import { setVersion } from "./shared/version";
import { setConnectionStatus } from "./shared/connectionStatus";
import { setRecording } from "./shared/audio";

const SET_ACCOUNT_CHANNEL = "set-account";
const SET_PROFILE_CHANNEL = "set-profile";
const SET_VERSION_CHANNEL = "set-version";

const INIT_MESSAGES_CHANNEL = "init-messages";
const ADD_MESSAGE_CHANNEL = "add-message";
const UPDATE_MESSAGE_CHANNEL = "update-message";
const DELETE_MESSAGE_CHANNEL = "delete-message";

const CONNECTION_STATUS_CHANNEL = "set-connection-status";

const RECORDING_CHANNEL = "recording";
const PLAYBACK_CHANNEL = "playback";

export const setAccountListener = new IpcRendererListener({
    channel: SET_ACCOUNT_CHANNEL,
    listenerCallback: setAccount
});

export const setVersionListener = new IpcRendererListener({
    channel: SET_VERSION_CHANNEL,
    listenerCallback: setVersion
});

export const setProfileListener = new IpcRendererListener({
    channel: SET_PROFILE_CHANNEL,
    listenerCallback: setProfile
});

export const initMessagesListener = new IpcRendererListener({
    channel: INIT_MESSAGES_CHANNEL,
    listenerCallback: setMessages
});

export const addMessagesListener = new IpcRendererListener({
    channel: ADD_MESSAGE_CHANNEL,
    listenerCallback: addMessage
});

export const updateMessagesListener = new IpcRendererListener({
    channel: UPDATE_MESSAGE_CHANNEL,
    listenerCallback: updateMessage
});

export const deleteMessagesListener = new IpcRendererListener({
    channel: DELETE_MESSAGE_CHANNEL,
    listenerCallback: deleteMessage
});

export const connectionStatusListener = new IpcRendererListener({
    channel: CONNECTION_STATUS_CHANNEL,
    listenerCallback: setConnectionStatus
});

export const recordingListener = new IpcRendererListener({
    channel: RECORDING_CHANNEL,
    listenerCallback: setRecording
});

export const playbackListener = new IpcRendererListener({
    channel: PLAYBACK_CHANNEL,
    listenerCallback: animatePlayback
});