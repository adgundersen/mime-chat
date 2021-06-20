
import { IpcRendererListener } from "./composables/useIpcRend"
import { setProfile } from "./composables/useProfile";
import { setMessages, addMessage, updateMessage } from "./composables/useMessages";

const SET_PROFILE_CHANNEL = "set-profile";

const INIT_MESSAGES_CHANNEL = "init-messages";
const ADD_MESSAGE_CHANNEL = "add-message";
const UPDATE_MESSAGE_CHANNEL = "update-message";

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

