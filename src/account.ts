
import { postAuth, postLogin, postLogout } from "@/api/account";
import { endSession, launchSession } from "@/session";
import { getToken, clearToken, setToken } from "@/composables/store";
import { parseAuthRes } from "./auth";

export const accountAuth = async (): Promise<Error | AuthState> => {

    /* attempt to get a login token from the store */
    const token = getToken();

    /* try to login with it, returns platform secret and new token on success */
    if (token) {
        try {

            const res = await postAuth(token);

            const parsed = parseAuthRes(res);

            setToken(parsed.token)

            return {
                profile: parsed.profile,
                token: parsed.token
            };

        } catch(e) {
            console.log('[ACCOUNT]', e);
            clearToken();
            throw(new Error('Failed to authenticate.'));

        }
    } else {
        throw(new Error('Unable to authenticate.'));
    }
};

export const accountLogin: IpcHandlerCallback<AccountCredentials, Profile> = async (payload) => {
     const account = payload as AccountCredentials;
     try {

         // attempt login with email password
         const res = await postLogin(account.email, account.password);
         const parsed = parseAuthRes(res);

         // save jwt token and profile
         setToken(parsed.token)

         // launch session
         launchSession(parsed.token)

         // return profile to renderer
         return parsed.profile;

     } catch(e) {
         throw e;
     }
}

// export const accountLogin = async (account: Account): Promise<Error | Profile> => {
//
//     try {
//
//         // attempt login with email password
//         const res = await postLogin(account.email, account.password);
//         const parsed = parseAuthRes(res);
//
//         // save jwt token and profile
//         setToken(parsed.token)
//
//         // launch session
//         launchSession(parsed.token)
//
//         // return profile to renderer
//         return parsed.profile;
//
//     } catch(e) {
//         console.log('[ACCOUNT]', e);
//         throw (new Error('Failed to authenticate'));
//     }
//
// }

export const accountLogout = async (): Promise<Error | void> => {

    try {
        // post logout to backend
        await postLogout();

        // remove key and crimataId
        clearToken();

        // kill crimata platform session
        endSession();

        return;

    } catch(e) {
        console.log('[ACCOUNT]', e);
        return (new Error('Failed to logout. Please try again.'));
    }

}


