/*
 * Creates a websocket session with Crimata Servers.
 * 
 * Connects to Servers and attempts token authentication. Will send the result 
 * of the authentication to the window. It will then serve as a communication
 * interface between the window and the servers. It will automatically try to 
 * reconnect on websocket disconnect.
 */

import { backgroundMitt } from './emitter';
import { ipcMain, IpcMainEvent } from "electron";

import useWebSockets from "@/modules/ws";

import { handleAuthMessage, handleStandardMessage, handleProfileMessage, handleAnnotation } from "./handlers";

// Key for key-based auth.
let key: string;




// Calls appropriate endpoint for a server message.
const onMessage = (data: string) => {
    const message = JSON.parse(data)

    if (message.hasOwnProperty("key")) {
        handleAuthMessage(message)
    }

    else if (message.content) {
        handleStandardMessage(message)
    }

    else if (message.first) {
        handleProfileMessage(message)
    }

    else {
        handleAnnotation(message)
    }

};

// Attempt token authentication onOpen.
const onOpen = () => {
    if (key) {
        sendMessage({
            "key": key,
            "usr": false,
            "pwd": false
        })
    }
}

const { createSocket, sendMessage } = useWebSockets(onMessage, onOpen);

// Handle messages from window/client.
const onMessageFromWindow = (_event: IpcMainEvent, payload: any) => {
    console.log("New client message")

    const success = sendMessage(payload)

    if (!success) {
        console.log("Unable to send message: ", payload)
    }
    
}

// Call this to initialize session with Crimata servers.
export const initSession = (key: string) => {

    // Set the key.
    key = key;

    // Open socket connection.
    createSocket()

    // Attach listeners for frontend.
    ipcMain.removeAllListeners("client-message")
    ipcMain.on("client-message", onMessageFromWindow);

    
}