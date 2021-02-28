"use strict";

import { BrowserWindow, ipcMain } from "electron";
import { createProtocol } from "vue-cli-plugin-electron-builder/lib";
import { backgroundMitt } from './emitter';
import { updateRecorder } from './audio';
import * as path from "path";

interface WindowSettings {
  width: number;
  height: number;
  resizable: boolean;
}

interface RenderMessage {
  content: string;
  context: string;
  subContext: string;
  modifiers: string;
  time: string;
  id: string;
}

interface IpcRendererPayload {
  endpoint: string;
  message: RenderMessage | null;
}

let win: BrowserWindow | null;

const windowMount = (): void => {
  backgroundMitt.emit('window-active', true);
  ipcMain.removeAllListeners('update-recorder');
  ipcMain.on('update-recorder', updateRecorder);
  // handle renderer auth-token event
  ipcMain.removeHandler('nav-bar'); // avoid setting duplicate handlers
  ipcMain.handle('nav-bar', navBarHandler);
}

const windowDismount = (): void => {
  win = null;
  backgroundMitt.emit('window-active', false);
  ipcMain.removeAllListeners('update-recorder');
}

backgroundMitt.on('ipc-renderer', (payload: IpcRendererPayload) => {
  if (win)
    win.webContents.send(payload.endpoint, {
      message: payload.message
    });
});

export const createWindow = async (options: WindowSettings): Promise<void> => {
  return new Promise((resolve, _reject) => {

    if (win) resolve();

    win = new BrowserWindow({
      width: options.width,
      height: options.height,
      resizable: options.resizable,
      backgroundColor: '#EBEBEB',
      frame: false,
      minWidth: 350,
      minHeight: 500,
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
    } else {
      createProtocol("app");
      // Load the index.html when not in development
      win.loadURL("app://./index.html");
    }

    // Handle window close.
    win.on("closed", windowDismount);

    win.once('ready-to-show', () => {
      if (win) win.show()
    })

    win.webContents.on('did-finish-load', () => {
      windowMount();      
      resolve();
    });

  });
};

// call this function on nav bar click
function navBarHandler(_event, action: string) {
    switch(action) {
        case 'close':
            if (win) win.close();
            break;
        case 'min':
            if (win) win.minimize();
            break;
    }
}
