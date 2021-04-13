/*
 * Entry point for Crimata electron app.
 * "Look on my Works, ye Mighty, and despair!"
 */

"use strict";

const log = require("electron-log")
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
