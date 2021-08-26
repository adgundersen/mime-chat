import { app } from "electron";

import { LaunchSession, EndSession } from "@/session";
import { store } from "@/composables/useStore";
import { postAuth, postLogin, postLogout } from "@/api/account";
import { backgroundMitt, ipcEmit } from "@/composables/useEmitter";

/* Either null or a crimataId */
let account: string | null = null;

const parseAuthRes = (authRes: any) => {
    const token = authRes.headers['set-cookie'][0].split(";")[0].split("=")[1] as string;
    const crimataId = authRes.data as string;
    return {token, crimataId}
};

export const accountAuth = async (): Promise<void> => {

    /* attempt to get a login token from the store */
    const token = store.get("token");

    try {

        if (token) {

            // attempt to login with token
            const res = await postAuth(token);
            const parsed = parseAuthRes(res);

            // save jwt token and profile
            store.set("token", parsed.token);
            account = parsed.crimataId

            // launch session
            LaunchSession(parsed.token);

        } else throw(new Error('Failed to authenticate (no token).'));

    } catch (e) {
        console.log(e);
        store.delete("token");

    } finally {

        // push state changes to the frontend
        updateAppState();

    }

};

export const accountLogin = async (payload: any): Promise<Error | void> => {

     const creds = payload as AccountCredentials;

     try {

         // attempt login with email password
         const res = await postLogin(creds.email, creds.password);
         const parsed = parseAuthRes(res);

         // save jwt token and profile
         store.set("token", parsed.token);
         account = parsed.crimataId;

         // launch session
         LaunchSession(parsed.token);

         // push state changes to the frontend
         updateAppState();

         return;

     } catch(e) {
         store.delete("token");
         throw e;
     }

}

export const accountLogout = async (): Promise<Error | void> => {

    try {
        // post logout to backend
        await postLogout();

        // remove key and account
        store.delete("token");
        account = null;

        // push account state to browser
        ipcEmit("set-account", account);

        // kill crimata platform session
        EndSession();

        return;

    } catch(e) {
        console.log('[ACCOUNT]', e);
        return (new Error('Failed to logout. Please try again.'));
    }

}

// logout when auth fails on platform end
backgroundMitt.on("close-auth-fail", async (_payload: any) => {

    await accountLogout();

});

// emits state of account, version, and UI
export const updateAppState = () => {

    ipcEmit("set-account", account);

    ipcEmit("set-version", app.getVersion());

}




