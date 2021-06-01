
"use strict";

import { app, dialog } from "electron";
import { createWindow } from './window';
import { stopStream } from './audio';
import { backgroundMitt } from '@/modules/emitter';
import useIpc from "@/background/ipc/index";
const { autoUpdater } = require('electron-updater');

let win: boolean;

// Listen for window creation.
backgroundMitt.on('window-active', (state: boolean) => {
    win = state;
});

// Auto updating.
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



// Run when electron app is initialized.
async function main(): Promise<void> {

    console.log("MAIN:Initializing Electron App.");

    useIpc();

    // Must wait til window is created.
    await createWindow();

}

// Root function of app.
export function initApp(dev: boolean): void {

    // On initial startup.
    app.on("ready", () => {
        // autoUpdater.checkForUpdates()
        main();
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

