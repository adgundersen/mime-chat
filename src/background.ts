/*
 * Entry point for Crimata electron app.
 * "Look on my Works, ye Mighty, and despair!"
 */

"use strict";

import { protocol, dialog } from "electron";
const { autoUpdater } = require('electron-updater')
const log = require("electron-log")
import { initApp } from './background/init';

// Scheme must be registered before the app is ready
protocol.registerSchemesAsPrivileged([
    { scheme: "app", privileges: { secure: true, standard: true } }
]);

// Load environment variable
const isDev = require('electron-is-dev');



// setTimeout(function () {
//   autoUpdater.checkForUpdatesAndNotify()
// }, 10000)

// Check for an update every 2min.
// setInterval(() => {
//   autoUpdater.checkForUpdatesAndNotify()
// }, 120000)

// NOTE Program Begins Here
(async () => {
    autoUpdater.requestHeaders = { 'PRIVATE-TOKEN': 'seMF_apn237iUw8puG9a' }
    autoUpdater.logger = log;

    // Check for an update 10sec after Program Starts
    setTimeout(function () {
      autoUpdater.checkForUpdatesAndNotify()
    }, 10000)

    // Check for an update every 2min.
    setInterval(() => {
      autoUpdater.checkForUpdatesAndNotify()
    }, 120000)

    console.log('Starting Crimata electron app.');
    initApp(isDev);

})();


// Auto app updates.
// if (!isDev) {
//     autoUpdater.on('update-downloaded', (event, releaseNotes, releaseName) => {
//       const dialogOpts = {
//         type: 'info',
//         buttons: ['Restart', 'Later'],
//         title: 'Application Update',
//         message: releaseName,
//         detail: 'A new version has been downloaded. Restart the application to apply the updates.'
//       }
//
//       dialog.showMessageBox(dialogOpts).then((returnValue) => {
//         if (returnValue.response === 0) autoUpdater.quitAndInstall()
//       })
//     })
//
//     setInterval(() => {
//         autoUpdater.checkForUpdates()
//     }, 5000)
// }
