"use strict";

import WebSocket from 'ws';
import { windowEmitter } from './windowEmitter';
import { ipcMain  } from "electron";

interface RenderMessage  {
  content: string;
  context: string;
  subContext: string;
  modifiers: string;
  time: string;
  id: string;
}

interface UserCreds {
    email: string;
    password: string;
}

const ip = 'ws://localhost';
const port = 8081;
const reconnectTimeout = 3000; //ms
let socket: WebSocket;
let success = false;
let auth = false;

const receiveMessage = (message: string): void => {

    while(!auth) {
        windowEmitter.emit('auth-res', message);
        return;
    }

    const parsed: RenderMessage  = JSON.parse(message);

    windowEmitter.emit('ipc-renderer', {
        endpoint: 'render-message',
        message: parsed
    });
};

const authSession = async (_event, payload: string | UserCreds | null): Promise<string> => {
    return new Promise((resolve, reject) => {
        console.log('authenticating...');
        windowEmitter.on('auth-res', (res: string) => {
            if (res === 'locked') {
                reject(res);
            } else {
                auth = true;
                resolve(res);
            }
        });
        if (!payload) {
            socket.send('no-token');
        } else if (typeof payload === 'string' || payload instanceof String) {
            socket.send(payload);
        } else {
            socket.send(JSON.stringify(payload));
        }
    });
};

export const sendMessage = (content: string | Buffer) => {
    if (content instanceof Buffer) {
        socket.send(content);
    } else if (content){
        socket.send(JSON.stringify(content));
    }
}

export const initSession = () => {
    if (socket) {
        socket.removeAllListeners();
        socket.terminate();
        socket.close();
        success = false;
    }

    console.log('Connecting to Crimata Servers...');

    socket = new WebSocket(`${ip}:${port}`);
    socket.binaryType = 'arraybuffer';

    // handle renderer auth-token event
    ipcMain.removeHandler('auth-user'); // avoid setting duplicate handlers
    ipcMain.handle('auth-user', authSession);

    socket.on('open', () => {
        console.log('Success! Connected to Crimata.');

        // fetch token from renderer
        windowEmitter.emit('ipc-renderer', {
            endpoint: 'fetch-token',
            message: null
        });
        success = true;

    });

    socket.on('error', (_e) => {
        console.log('ERROR: Failed to connect.');
        socket.removeAllListeners();
        socket.close();
        setTimeout(()=> {
            if (!success) {
                console.log('Attempting reconnect.');
                initSession();
            }
        }, reconnectTimeout);

    });

    socket.on('close', () => {
        console.log('Connection droped. Restarting.')
        initSession();
    });

    socket.on("message", receiveMessage);
};

