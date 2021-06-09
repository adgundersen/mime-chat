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

import { fetchAccount, submit } from "@/api/account";
import { launchSession, endSession } from "@/session";
import useIpc from "@/ipc/index";
import store from "@/composables/store";

/* user profile, signals whether user is logged in */
let auth: Profile | null = null;

/* authenticate the user */
export async function authenticate(email: string, password: string) {

    /* attempt normal login */
    try {
        auth = await submit(email, password);
    } catch (e) {
        console.log(e);
    }

    /* launch if profile */
    if (auth) {
        launchSession(auth);
    }

}

/* logout the user, end the session */
export function deauthenticate() {

    /* set profile back to null */
    auth = null;

    /* terminate the session */
    endSession();

}

export default async function main() {

    /* launch browser window */
    // await createWindow();

    /* attempt key-based authentication with business api */
    const token = store.get('key', null);
    const crimataId = store.get('crimataId', null);

    try {
        const res = await fetchAccount(crimataId, token);
        auth = parseAuthRes(res);
    } catch (e) {
        console.log('[MAIN]', e);
    }

    /* connect to Crimata, or listen for manual login req */
    if (auth) {
        launchSession(auth);
    }

    /* initiate controls for frontend to use when needed */
    useIpc();

}