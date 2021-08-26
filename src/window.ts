import fs from 'fs';
import path from "path";
import { BrowserWindow, app } from "electron";
import { createProtocol } from "vue-cli-plugin-electron-builder/lib";

import { config } from "@/config";
import { store } from "@/composables/useStore";
import { backgroundMitt } from '@/composables/useEmitter';

let win: BrowserWindow | null;

/* x, y coordinates and size, must persist; initialized with defaults */
let winPosition: WindowPosition = { width: 600, height: 500, x: null, y: null }

/* Focused and open states */
let winState: WindowState;

function updateWindowPosition()
{
    if (win)
    {
        const bounds = win.getBounds();
        const pos = win.getPosition();

        winPosition.width = bounds.width;
        winPosition.height = bounds.height;
        winPosition.x = pos[0];
        winPosition.y = pos[1];

        store.set("window-position", winPosition);
    }
}

// Called when a NavBar button is pressed.
function onNavBar(payload: string): void 
{
  if (win) 
  {
    if (payload === "close") 
    {
      win.close();
      backgroundMitt.removeAllListeners("ipc-renderer");
    } 
    else 
    {
      win.minimize();
    }
  }
}

// Util function to render message on ipc-renderer event.
const postToWindow = <T>(e: IpcRendererEvent<T>): void => 
{
    if (win) 
    {
        win.webContents.send(e.channel, e.payload);
    }
}

// function used by run.ts to create the main window.
async function CreateWindow(): Promise<void> 
{
    return new Promise((resolve, _reject) => 
    {
        if (win) resolve(); /* no duplicate */

        const pos = store.get("window-position");
        if (pos) winPosition = pos;

        win = new BrowserWindow(
        { 
            width:           winPosition.width,
            height:          winPosition.height,
            x:               winPosition.x as number,
            y:               winPosition.y as number,
            resizable:       true,
            backgroundColor: '#EBEBEB',
            frame:              false,
            minWidth:        350,
            minHeight:       500,
            webPreferences:  { nodeIntegration: (process.env.ELECTRON_NODE_INTEGRATION as unknown) as boolean, preload: path.join(__dirname, "preload.js") }
        }
        );

        if (win) winState.open = true;

        // Load the URL.
        if (process.env.WEBPACK_DEV_SERVER_URL)
        {
            win.loadURL(process.env.WEBPACK_DEV_SERVER_URL as string); // dev
        }
        else
        {
            createProtocol("app");
            win.loadURL("app://./index.html"); // prod
        }

        // Handle window close.
        win.on("closed", () => win = null);

        // Save window state on resize and move.
        win.on("moved", updateWindowPosition);
        win.on("resize", updateWindowPosition);

        // For showing/hiding the splash screen.
        win.webContents.on('did-finish-load', () => 
        {
            if (win)
            win.webContents.send('window-ready', { message: true });

            backgroundMitt.on("ipc-renderer", postToWindow);

            resolve();
        }
        );
  }
  );
}

export { CreateWindow, onNavBar, winState };
