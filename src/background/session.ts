import WebSocket from 'ws';
import { windowEmitter } from './windowEmitter';
import { ipcMain  } from "electron";

type Message = {
    type: string;
    id: string;
}

interface RenderMessage  extends Message  {
  content: string;
  context: string;
  subContext: string;
  modifiers: string;
  time: string;
}

interface AuthUser extends Message  {
    email: string;
    firstName: string;
    lastName: string;
    access_token: string;
}

const ip = 'ws://localhost';
const port = 8080;
const reconnectTimeout = 3000; //ms
let socket: WebSocket;
let success = false;

const receiveMessage = (message: string): void => {
  // NOTE assuming message is JSON string
  if (message === 'locked') {
      windowEmitter.emit('auth-resp', message);
      return;
  }
  const parsed: RenderMessage | AuthUser  = JSON.parse(message);
  if (parsed.type === "render") {
    windowEmitter.emit('ipc-renderer', {
        endpoint: 'render-message',
        message: parsed
    });
  }
}

const authToken = async (event: any, token: string): Promise<string | AuthUser > => {
    return new Promise((resolve, reject) => {
        console.log('authenticating...');
        windowEmitter.on('auth-resp', (arg: string | AuthUser) => {
            if (arg === 'locked') {
                reject(arg);
            }
            resolve(arg);
        });
        if (token) {
            socket.send(token);
        } else {
            socket.send('no-token');
        }
    });
};

// Connect and authenticate
export function initSession() {

    socket = new WebSocket(`${ip}:${port}`);
    socket.binaryType = 'arraybuffer';

    socket.on('open', () => {
        console.log('Connected to crimata-platform');
        success = true;

        // handle renderer auth-token event
        ipcMain.removeHandler('auth-token'); // avoid setting duplicate handlers
        ipcMain.handle('auth-token', authToken);

        // fetch token from renderer
        windowEmitter.emit('ipc-renderer', {
            endpoint: 'fetch-token',
            message: null
        });

    })

    socket.on("message", receiveMessage);

    setTimeout(()=> {
        if (!success) {
            // initSession();
            throw new Error('Unable to connect to crimata-platform');
        }
    }, reconnectTimeout);
}

export const authLogin = (event: any, arg: any) => {
    try {
        sendMessage(arg)
        windowEmitter.on('auth-resp', (payload: AuthUser) => {
            event.reply('auth-login-reply', payload);
        })
    } catch(e) {
        console.log('Error loging in' + e);
        event.reply('auth-login-reply', e);
    }
}

export const sendMessage = (content: string | Buffer) => {
    if (content instanceof Buffer) {
        socket.send(content);
    } else if (content){
        socket.send(JSON.stringify(content));
    }
}
