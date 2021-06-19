
"use strict";

import { accountLogin, accountLogout, accountProfile } from "@/account";
import { IpcHandler } from "@/composables/useIpcMain";
import { flush } from "@/audio";


const LOGIN_CHANNEL = "invoke-account-login";
const LOGOUT_CHANNEL = "invoke-account-logout";
const GET_AUDIO_CHANNEL = "invoke-audio-flush";

export const loginHandler =  new IpcHandler({
    channel: LOGIN_CHANNEL,
    handlerCallback: accountLogin
});

export const logoutHandler =  new IpcHandler({
    channel: LOGOUT_CHANNEL,
    handlerCallback: accountLogout
});

export const getAudioHandler = new IpcHandler({
    channel: GET_AUDIO_CHANNEL,
    handlerCallback: flush
});


