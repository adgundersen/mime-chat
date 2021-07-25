
"use strict";

import { accountLogin, accountLogout } from "@/account";
import { IpcHandler } from "@/composables/useIpcMain";


const LOGIN_CHANNEL = "invoke-account-login";
const LOGOUT_CHANNEL = "invoke-account-logout";

export const loginHandler =  new IpcHandler({
    channel: LOGIN_CHANNEL,
    handlerCallback: accountLogin
});

export const logoutHandler =  new IpcHandler({
    channel: LOGOUT_CHANNEL,
    handlerCallback: accountLogout
});
