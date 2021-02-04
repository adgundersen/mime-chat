import { 
  app, 
  protocol, 
  BrowserWindow, 
  ipcMain 
} from "electron";
import { createProtocol } from "vue-cli-plugin-electron-builder/lib";
import installExtension, { VUEJS_DEVTOOLS } from "electron-devtools-installer";
import * as path from "path";
import WebSocket from "ws";


const isDevelopment = process.env.NODE_ENV !== "production";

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
    width: 350,
    height: 500,
    resizable: true,
    maximizable: false,

    // Postition at launch
    x: 10,
    y: 10,

    webPreferences: {
      devTools: false,

      nodeIntegration: 
        (process.env.ELECTRON_NODE_INTEGRATION as unknown) as boolean,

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


  // Websockets config.
  win.webContents.on('did-finish-load', () => {

    // Define the websocket
    const ws = new WebSocket("ws://localhost:8080");

    // Send ID on open.
    ws.on("open", function open() {
      ws.send("gundersena@crimata.com");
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

    ipcMain.on('update-recorder', (Event: any, record: boolean) => {
       // ai.start();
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

  // For windows.
  if (process.platform === "win32") {
    process.on("message", data => {
      if (data === "graceful-exit") {
        app.quit();
      }
    });
  } 

  else {
    process.on("SIGTERM", () => {
      app.quit();
    });
  }
}