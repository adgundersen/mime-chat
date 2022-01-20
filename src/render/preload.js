const { contextBridge, ipcRenderer } = require("electron");

/** The main <-> render interface */

const validFromMainChannels = [
    "set-account", 
    "message", 
    "ws-status",
    "record",
    "playback"
];

const validToMain = [
    "messenger",
    "message",
    "login",
    "logout",
    "encode",
    "decode",
    "nav-bar"
]

ipcRenderer.setMaxListeners(250);

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
// TODO: Implement argument filtering for added security
contextBridge.exposeInMainWorld(
    "mainApi", {        
        invoke: async (channel, ...args) => {
            if (validToMain.includes(channel)) {
                try {
                    const res = await ipcRenderer.invoke(channel, ...args);
                    return res;
                } catch (e) {
                    console.log("IPCRenderer.invoke error");
                }
            }
        },
        send: (channel, ...args) => {
            if (validToMain.includes(channel)) {
                ipcRenderer.send(channel, ...args);
            }
        },
        on: (channel, func) => {
            if (validFromMainChannels.includes(channel)) {
                ipcRenderer.on(channel, (event, ...args) => func(...args));
            }
        },
        removeAllListeners: (channel) => {
            ipcRenderer.removeAllListeners(channel);
        }
    }
);
