"use strict";

import WebSocket from 'ws';
import { backgroundMitt } from './emitter';
import { ipcMain } from "electron";
import { play } from './audio';
import { UserCreds, ClientMessage } from "@/types/message/index";
import { clientMessage } from '@/modules/message';
import { v4 as uuidv4 } from 'uuid';

const ip = 'ws://127.0.0.1';
const port = 8760;
const reconnectTimeout = 3000; //ms
let socket: WebSocket;
let success = false;
let auth = false;

const onAuthSession = async (_event, payload: string | UserCreds | null): Promise<string> => {
    return new Promise((resolve, reject) => {

        console.log('authenticating...');

        backgroundMitt.once('auth-res', (res: string) => {

            if (res === 'locked') {
                reject(res);
            } else {
                console.log('Success!');
                auth = true;
                resolve(res);
            }

        });

        if (!payload) {
            socket.send('no-token');
        } else if (payload instanceof String || typeof payload === 'string') {
            socket.send(payload);
        } else {
            socket.send(JSON.stringify(payload));
        }

    });
};

const onMessage = (message: string): void => {

    while (!auth) {
        backgroundMitt.emit('auth-res', message);
        return;
    }

    // Parse the message.
    const m = JSON.parse(message);

    // check to see if this is a Render Message.
    if (m.content) {

        // If there is audio, play it.
        if (m.content.audio) {
            const audioBytes = Buffer.from(m.content.audio as string, 'hex');
            m.content.audio = true;
            play(audioBytes);
        } else {
            m.content.audio = false;
        }

        // if there is no unique id, add it.
        if(!m.uid) m.uid = uuidv4();
    }

    backgroundMitt.emit('ipc-renderer', {
        endpoint: 'render-message',
        message: m
    });

};

const onClientMessage = (_event, payload: ClientMessage): void => {
    console.log('sending message');
    socket.send(JSON.stringify(payload));
}

const restart = () => {    
    auth = false;
    initSession();
}

// Run every time we want to connect to backend.
export function initSession(): void {

    // Close existing sockets.
    if (socket) {
        socket.removeAllListeners();
        socket.terminate();
        socket.close();
        success = false;
    }

    // Init new socket.
    socket = new WebSocket(`${ip}:${port}`);
    socket.binaryType = 'arraybuffer';

    // handle renderer auth-token event
    ipcMain.removeHandler('auth-session'); // avoid setting duplicate handlers
    ipcMain.handle('auth-session', onAuthSession);

    // handle user message event
    ipcMain.removeAllListeners('client-message');
    ipcMain.on('client-message', onClientMessage);

    // handle renderer logout event
    ipcMain.removeAllListeners('logout');
    ipcMain.on('logout', (_event, _payload: string) => restart());

    // Connect to the backend.
    socket.on('open', () => {
        console.log('Connected to Crimata Servers.');

        // call auth renderer event on connection
        backgroundMitt.emit('ipc-renderer', {
            endpoint: 'auth',
            message: null
        });

        success = true;

    });

    // Handle for failed connect, try again.
    socket.on('error', (_e) => {
        console.log('ERROR: Failed to connect.');
        socket.removeAllListeners();
        socket.close();
        setTimeout(() => {
            if (!success) {
                console.log('Reconnecting...');
                initSession();
            }
        }, reconnectTimeout);

    });

    socket.on('close', () => {
        console.log('Connection droped! Restarting...');
        restart();
    });

    socket.on("message", onMessage);
}


export function sendAudio(content: string, uid: string): void {
    const m = clientMessage("", content, uid);
    socket.send(JSON.stringify(m));
}

