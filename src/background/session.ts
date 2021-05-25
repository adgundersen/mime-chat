/*
 * Creates a websocket session with Crimata Servers.
 *
 * Connects to Servers and attempts key authentication. Server will respond
 * with key and user profile. We send the profile to the browser. We also
 * resend this information on new broser window. We then serve as a
 * communication interface between the window and the servers. It will
 * automatically try to reconnect on websocket disconnect.
 */

import { backgroundMitt } from "@/modules/emitter";
import { ipcEmit, loadState, saveToJson } from './helpers';
import { ipcMain, IpcMainEvent, IpcMainInvokeEvent } from "electron";

import useWebSockets from "./websockets";

import { play } from "./audio";
import { renderMessage } from "@/modules/message";
import { AuthProtocol, SessionState, Profile } from "@/types";

let win = true;

// Info saved to json on quit (key, newMessages).
let state: SessionState;

// Profile of current user.
let profile: Profile | boolean;

// Called when server sends auth message.
export const updateState = (res: AuthProtocol) => {
    console.log("SESS:Auth message received: \n" +
                `    key: ${res.key}\n` +
                `    alias: ${res.profile}`)

    if (state) {

        // Update key.
        state.key = res.key;

        // Update the user profile.
        profile = res.profile;

        // Send upated profile to frontend.
        console.log("SESS:Sending updated user profile to browser.")
        ipcEmit("update-state", {
            profile: profile,
            newMessages: state.newMessages
        })

        // Save the updated state to json.
        console.log("SESS:Saving session state.")
        saveToJson("session.json", state)

    }

}

// Send state on new window.
export const onAppMounted = (_event: IpcMainInvokeEvent, _payload: any) => {

    profile = true;
    console.log('testing!!!', profile)
    if (typeof profile !== 'undefined') {
        console.log("SESS:Sending user profile to browser.");
        ipcEmit("update-state", {
            profile: profile,
            newMessages: [],
        });
    }
}

// Calls appropriate endpoint for a server message.
const onMessage = (data: string) => {
    let message = JSON.parse(data);
    console.log('received new message', message);

    // Standard message.
    if (message.content) {

        // Convert to render message
        message = renderMessage(
            message.content.text,
            message.content.audio,
            message.context,
            message.modifier
        );

        if (win) {
            console.log("SESS:Emitting standard message.")
            if (message.audio) {
                play(message.audio)
            }
            ipcEmit("render-message", message)
        }

        else {
            console.log("SESS:No window: saving message.")
            state.newMessages.push(message);
        }
    }

    else {
        if (win) {
            ipcEmit("render-message", message)
        }
    }

};


// Websockets module.
const { createSocket, send } = useWebSockets(onMessage);

// Handle messages from window/client.
const onClientMessage = async (_event: IpcMainEvent, payload: any):Promise<void> => {
    console.log("New client message")

    if (payload.hasOwnProperty("key")) {
        return
    }
    try {
        send(payload)
    } catch(e) {
        console.log("Unable to send message: ", payload);
    }

}


// Call this to initialize session with Crimata servers.
export const initSession = () => {
    console.log("SESS:Creating new session.")

    // Load Json or createState.
    state = loadState("session.json");

    // Open socket connection.
    createSocket();

    // Attack browser window init listener.
    // ipcMain.removeAllListeners("app-mounted");
    // ipcMain.on("app-mounted", onAppMounted);

    // Attach listeners for frontend.
    ipcMain.removeAllListeners("client-message");
    ipcMain.on("client-message", onClientMessage);

    // Keep win up-to-date.
    backgroundMitt.on('window-active', (state: boolean) => {
        win = state;
    });

}
