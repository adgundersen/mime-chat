/**
 * Entry point for Crimata electron app.
 * "Look on my Works, ye Mighty, and despair!"
 */

"use strict";

import { app, protocol, globalShortcut } from "electron";

import main from "@/main";
import { CreateWindow, winState } from "@/window";
import { TerminateAudio } from '@/audio';
import { backgroundMitt } from '@/composables/useEmitter';

console.log('Starting Crimata electron app.');

// Scheme must be registered before the app is ready
protocol.registerSchemesAsPrivileged([
    { scheme: "app", privileges: { secure: true, standard: true } }
]);

const isDev = require('electron-is-dev');

/* Start main process on ready */
app.on("ready", async () => 
{
    await main();
}
);

app.on("will-quit", () => 
{
    TerminateAudio();
    globalShortcut.unregisterAll();
}
);

// When user clicks app icon (re-open)
app.on("activate", () => 
{
    if (!winState.open) CreateWindow();
}
);

// Exit cleanly on request from parent process in development mode.
if (isDev) 
{
    process.on("SIGTERM", () => 
    {
        app.quit();
    }
    );
}
