
"use strict";

import { Profile } from "@/types";
import { submit, fetchProfile, logout } from "@/api/account";
import { ipcMain } from "electron";
import { store } from "@/background/store";


const parseAuthRes = (authRes: any) => {
    const token = authRes.headers['set-cookie'][0].split(";")[0].split("=")[1] as string;
    const profile = authRes.data as Profile;
    return {
        token,
        profile
    }
};


const onProfile = async (_event: any, _payload: string) => (

    new Promise(async (resolve, reject) => {

        // get jwt token and crimataId from store
        const token = store.get('key');
        const crimataId = store.get('crimataId');

        // authenticate and fetch profile
        try {

            const res = await fetchProfile(
                crimataId,
                token
            );

            const parsed = parseAuthRes(res);
            resolve(parsed.profile);

        } catch(e) {
            reject(new Error('Failed to fetch profile.'));
        }
    })
)


const onLogin = async (_event: any, payload: string) => (

    new Promise(async (resolve, reject) => {

        const account = JSON.parse(payload);

        if ( account.password && account.email ) {
            try {
                const res = await submit(account.email, account.password);
                const parsed = parseAuthRes(res);

                // save jwt token and profile
                store.set('key', parsed.token);
                store.set('crimataId', parsed.profile.crimataId);

                // return profile to renderer
                resolve(parsed.profile);

            } catch(e) {
                console.log('[API]', e.response);
                reject(new Error('Failed to authenticate'));
            }
        }
    })
)

const onLogout = async (_event: any, _payload: string) => (

    new Promise(async (resolve, reject) => {

        try {
            // post logout to backend
            await logout();

            // remove key and crimataId
            store.delete('key');
            store.delete('crimataId');

            // TODO: kill crimata platform session

            resolve(null);
        } catch(e) {
            reject(new Error('Failed to logout. Please try again.'));
        }
    })
)


export const initAccountListener = () => {

    ipcMain.removeHandler("user-profile");
    ipcMain.handle("user-profile", onProfile);

    ipcMain.removeHandler("user-login");
    ipcMain.handle("user-login", onLogin);

    ipcMain.removeHandler("user-logout");
    ipcMain.handle("user-logout", onLogout);

}
