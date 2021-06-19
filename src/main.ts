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

import initIpcMain from "@/ipc/index";
import  { accountAuth } from "./account";
import { launchSession } from "./session";
import { ipcEmit } from "./composables/useEmitter";
import createWindow from "./window";

let authState: AuthState | null;

export default async function main() {

    /* initiate controls for frontend to use when needed */
    initIpcMain();

    /* launch browser window */
    await createWindow();

    try {
        authState = await accountAuth() as AuthState;
    } catch(e) {
        console.log('AUTH:', e);
        authState = null;
    } finally {
        let profile = null;
        if (authState) {
            launchSession(authState.token as string);
            profile = authState.profile;
        }
        ipcEmit("set-profile", profile);
    }

}
