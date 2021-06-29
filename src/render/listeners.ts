
import { IpcRendererListener } from "./composables/useIpcRend"
/*
 * Shared state imports
 * */
import { setProfile } from "./shared/profile";
import { setMessages, addMessage, updateMessage, deleteMessage } from "./shared/messages";
import { setConnectionStatus } from "./shared/connectionStatus";

const SET_PROFILE_CHANNEL = "set-profile";

const INIT_MESSAGES_CHANNEL = "init-messages";
const ADD_MESSAGE_CHANNEL = "add-message";
const UPDATE_MESSAGE_CHANNEL = "update-message";
const DELETE_MESSAGE_CHANNEL = "delete-message";
const CONNECTION_STATUS_CHANNEL = "set-connection-status";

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
