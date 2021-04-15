/*
 * Entry point for Crimata electron app.
 * "Look on my Works, ye Mighty, and despair!"
 */

"use strict";

const { autoUpdater } = require('electron-updater')

import { initApp } from './background/init';
import { protocol, dialog } from "electron";

// Scheme must be registered before the app is ready
protocol.registerSchemesAsPrivileged([
    { scheme: "app", privileges: { secure: true, standard: true } }
]);

// Load environment variable
const isDev = require('electron-is-dev');

// NOTE Program Begins Here
(async () => {

    autoUpdater.requestHeaders = { 'PRIVATE-TOKEN': 'seMF_apn237iUw8puG9a' }

    const dialogConfig = {
        type: 'info',
        buttons: ['Restart', 'Later'],
        title: 'Application Update',
        message: 'A new version has been downloaded. Restart to update.'
    }

    autoUpdater.on('checking-for-update', () => {
        console.log("Checking for update...")
    })

    autoUpdater.on('update-available', () => {
        console.log("Update available.")
    })

    autoUpdater.on('download-progress', function (progress: any) {
        console.log(`Downloading update: ${progress.percent}`)
    })

    autoUpdater.on('error', (err: any) => {
        console.log(String(err))
    })

    autoUpdater.on('update-downloaded', () => {
        console.log("Update downloaded.")
        dialog.showMessageBox(dialogConfig).then((returnValue) => {
            if (returnValue.response === 0) autoUpdater.quitAndInstall()
        })
    })

    autoUpdater.checkForUpdatesAndNotify()

    setInterval(() => {
        autoUpdater.checkForUpdatesAndNotify()
    }, 5000)

    console.log('Starting Crimata electron app.');
    initApp(isDev);

})();

https://gitlab.com/crimata/electron-app/-/package_files/9495519/download