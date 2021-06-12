/**
 * Where the background logic really begins, gets called by app.onReady().
 * 
 * Handles authentication. If profile is set, we launch a session, which consis
 * of opening a connection with the platform, initializing the audio streams.
 * 
 * The session is primarily an interface between the frontend and the platform,
 * relaying messages from one to the other.
 * 
 */

import { tokenAuth, usrPwdAuth } from "@/api/account";
import { launchSession, endSession } from "@/session";
import useIpc from "@/ipc/index";
import store from "@/composables/store";

/* authenticate the user */
export async function authenticate(email: string, password: string) {

    /* attempt normal login */
    const platformKey, token, crimataId = await usrPwdAuth(email, password);

    /* launch if successful */
    if (platformKey)
    launchSession(platformKey, crimataId);

    /* save the token */
    store.set("token", token);

}

/* logout the user, end the session */
export function deauthenticate() {

    /* terminate the session */
    endSession();

}

export default async function main() {

    /* initiate controls for frontend to use when needed */
    useIpc();

    /* launch browser window */
    await createWindow();

    /* attempt to get a login token from the store */
    const token = store.get("token");

    /* try to login with it, returns platform secret and new token on success */
    if (token)
    const newToken, profile = await tokenAuth(token);

    /* if secret, we launch a session */
    if (newToken)
    launchSession(newToken, profile);

    /* finally, save the most recent token */
    store.set("token", newToken);

}