"use strict";

import { app, protocol, BrowserWindow, ipcMain } from "electron";
import { createProtocol } from "vue-cli-plugin-electron-builder/lib";
import installExtension, { VUEJS_DEVTOOLS } from "electron-devtools-installer";
const isDevelopment = process.env.NODE_ENV !== "production";
import * as path from "path";
const fs = require('fs');
import WebSocket from "ws";
const portAudio = require('naudiodon');
console.log(portAudio.getDevices());

// Create an instance of AudioIO with inOptions (defaults are as below), which will return a ReadableStream
const audioOptions = {
  channelCount: 2,
  sampleFormat: portAudio.SampleFormat16Bit,
  sampleRate: 44100,
  deviceId: -1, // Use -1 or omit the deviceId to select the default device
  closeOnError: true // Close the stream if an audio error is detected, if set false then just log the error
}

// Create an instance of AudioIO with outOptions (defaults are as below), which will return a WritableStream
const ao = new portAudio.AudioIO({
  outOptions: audioOptions 
});

let ai = new portAudio.AudioIO({
  inOptions: audioOptions
});

const filename = "rawAudio.wav";

// Create a write stream to write out to a raw audio file
const writeStream = fs.createWriteStream(filename);
ai.pipe(writeStream);
// Keep a global reference of the window object, if you don't, the window will
// be closed automatically when the JavaScript object is garbage collected.
let win: BrowserWindow | null;

// Scheme must be registered before the app is ready
protocol.registerSchemesAsPrivileged([
  { scheme: "app", privileges: { secure: true, standard: true } }
]);

function createWindow() {
  // Create the browser window.
  win = new BrowserWindow({
    width: 450,
    height: 1025,
    resizable: true,
    webPreferences: {
      // Use pluginOptions.nodeIntegration, leave this alone
      // See nklayman.github.io/vue-cli-plugin-electron-builder/guide/security.html#node-integration for more info
      nodeIntegration: (process.env
        .ELECTRON_NODE_INTEGRATION as unknown) as boolean,
      preload: path.join(__dirname, "preload.js")
    }
  });

  if (process.env.WEBPACK_DEV_SERVER_URL) {
    // Load the url of the dev server if in development mode
    win.loadURL(process.env.WEBPACK_DEV_SERVER_URL as string);
    // NOTE uncomment for dev tools on app launch
    if (!process.env.IS_TEST) win.webContents.openDevTools();
  } else {
    createProtocol("app");
    // Load the index.html when not in development
    win.loadURL("app://./index.html");
  }

  win.webContents.on('did-finish-load', () => {

    const ws = new WebSocket("ws://localhost:8080");
    ws.on("open", function open() {
      // ws.send("hernandeze2@xavier.edu");
    });
    ws.on("message", (message: any) => {
      const parsed = JSON.parse(message);
      console.log('new message', message)
      if (win) {
        win.webContents.send('render-message', {
          message: parsed
        })
      }
    });

    ipcMain.on('update-menu-bar', (Event: any, payload: any) => {
    // win.setTitle("Listening...");
    })

    ipcMain.on('send-message', (Event: any, payload: any) => {
      ws.send(JSON.stringify(payload));
    // win.setTitle("Listening...");
    })

    let audioData = "";
    ipcMain.on('update-recorder', (Event: any, record: boolean) => {
     if (record) {
       ai.start();
       // ai.on('data', (buf: Buffer) => {
       //    const base64Data = buf.toString('base64');
       //    audioData += base64Data;
       // }); 
     } else {
       ai.quit();

       const audio = {
         content: fs.readFileSync(filename).toString('base64'), 
       }
       const message = {
         text: "",
         audio
       }
       ws.send(JSON.stringify(message))
       ai =  new portAudio.AudioIO({
         inOptions: audioOptions
       })
       audioData = "";
     }
    })
  })

  win.on("closed", () => {
    win = null;
  });
}

// Quit when all windows are closed.
app.on("window-all-closed", () => {
  // On macOS it is common for applications and their menu bar
  // to stay active until the user quits explicitly with Cmd + Q
  if (process.platform !== "darwin") {
    app.quit();
  }
});

app.on("activate", () => {
  // On macOS it's common to re-create a window in the app when the
  // dock icon is clicked and there are no other windows open.
  if (win === null) {
    createWindow();
  }
});

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.on("ready", async () => {
  if (isDevelopment && !process.env.IS_TEST) {
    // Install Vue Devtools
    try {
      await installExtension(VUEJS_DEVTOOLS);
    } catch (e) {
      console.error("Vue Devtools failed to install:", e.toString());
    }
  }
  createWindow();
});

// Exit cleanly on request from parent process in development mode.
if (isDevelopment) {
  if (process.platform === "win32") {
    process.on("message", data => {
      if (data === "graceful-exit") {
        app.quit();
      }
    });
  } else {
    process.on("SIGTERM", () => {
      app.quit();
    });
  }
}
