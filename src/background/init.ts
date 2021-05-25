
"use strict";

import { app, dialog, ipcMain, IpcMainInvokeEvent } from "electron";
import { createWindow } from './window';
import { initSession, onAppMounted } from './session';
import { initAudioIO, stopStream } from './audio';
import { backgroundMitt } from '@/modules/emitter';
import { Profile } from "@/types";

let win: boolean;

// Listen for window creation.
backgroundMitt.on('window-active', (state: boolean) => {
    win = state;
});

// Auto updating.
const { autoUpdater } = require('electron-updater');
autoUpdater.requestHeaders = { 'PRIVATE-TOKEN': 'mvvgWYwWnot4bisiQMh_' }

autoUpdater.on('update-available', (info: any) => {
    console.log(`Update available: ${info.version}`)
})

autoUpdater.on('update-downloaded', (info: any) => {

    const updateDialog = {
        type: 'info',
        buttons: ['Restart', 'Later'],
        title: 'Application Update',
        message: info.version,
        detail: 'A new version has been downloaded. Restart the application to apply the updates.'
    }

    dialog.showMessageBox(updateDialog).then((returnValue) => {
        if (returnValue.response === 0) autoUpdater.quitAndInstall()
    })

})

interface AccountAuth {
    email: string;
    password?: string;
    key: string | null;
}

const onUserAuth = async (_event: any, payload: AccountAuth)
:Promise<Error | Profile> => (
    new Promise((resolve, reject) => {

        // check for login
        if (payload.password) {
            // await user login

        } else {
            // authenticate token
        }
    })
)

const onSessionInit = (_event: IpcMainInvokeEvent, payload: string) => {
    // Instantiate socket session with crimata-platorm.
    initSession();

    // Begin audio stream.
    initAudioIO();
}



// Run when electron app is initialized.
async function main() {

    console.log("MAIN:Initializing Electron App.");

    // Attack browser window init listener.
    ipcMain.removeAllListeners("app-mounted");
    ipcMain.on("app-mounted", onAppMounted);

    ipcMain.removeHandler("user-auth");
    ipcMain.handle("user-auth", onUserAuth);

    ipcMain.removeAllListeners("init-session");
    ipcMain.on("init-session", onSessionInit);

    // Must wait til window is created.
    await createWindow();

}

// Root function of app.
export function initApp(dev: boolean): void {

    // On initial startup.
    app.on("ready", () => {
        autoUpdater.checkForUpdates()
        main()
    });

    // Must keep to ensure app doesn't quit on close.
    app.on("before-quit", async () => {
        await stopStream();
    });

    // Must keep to ensure app doesn't quit on close.
    app.on("window-all-closed", () => {
    });

    // When user clicks app icon (re-open)
    app.on("activate", () => {

        if (!win) {
            createWindow();
        }

    });

    // Exit cleanly on request from parent process in development mode.
    if (dev) {
        process.on("SIGTERM", () => {
            app.quit();
        });
    }
}

