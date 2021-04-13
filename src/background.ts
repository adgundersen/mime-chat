/*
 * Entry point for Crimata electron app.
 * "Look on my Works, ye Mighty, and despair!"
 */

"use strict";

import { protocol, autoUpdater, dialog } from "electron";
import { initApp } from './background/init';

// Scheme must be registered before the app is ready
protocol.registerSchemesAsPrivileged([
    { scheme: "app", privileges: { secure: true, standard: true } }
]);

// Load environment variable
const isDev = require('electron-is-dev');

// NOTE Program Begins Here
(async () => {

    console.log('Starting Crimata electron app.');
    initApp(isDev);

})();

// Code for auto app updates.
if (!isDev) {

    autoUpdater.setFeedURL({
        url: "https://gitlab.com/api/v4/projects/25637892/releases",
        headers: {"PRIVATE-TOKEN": "fSCN8xr4EgccV7z1UNaw"},
        serverType: "default"
    })

    autoUpdater.on('update-downloaded', (event, releaseNotes, releaseName) => {
      const dialogOpts = {
        type: 'info',
        buttons: ['Restart', 'Later'],
        title: 'Application Update',
        message: process.platform === 'win32' ? releaseNotes : releaseName,
        detail: 'A new version has been downloaded. Restart the application to apply the updates.'
      }

      dialog.showMessageBox(dialogOpts).then((returnValue) => {
        if (returnValue.response === 0) autoUpdater.quitAndInstall()
      })
    })

    setInterval(() => {
        autoUpdater.checkForUpdates()
    }, 5000)
}