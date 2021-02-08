import { createWindow } from './createWindow';
import { ipcMain  } from "electron";
import WebSocket from 'ws';
import { windowEmitter } from './windowEmitter';
const portAudio = require('naudiodon');

/*
 * The main function will be run after electron app is ready.
 */
export function main(): void {

    let audioInput: string[] = [];

    const authUser = (event: any, arg: any) => {
        let reply;
        reply = {
            id: "2",
            email: "hernandeze@xavier.edu",
            firstName: "Enrique",
            lastName: "Hernandez",
            access_token: "test-token"
        }
        if (arg === ['undefined']) {
            reply = new Error('AUTH-FAILED');
        }
        event.reply('auth-user-reply', reply)
    }
    ipcMain.on('auth-user', authUser);

    const authLogin = (event: any, arg: any) => {
        console.log(arg)
        event.reply('auth-login-reply', true)
    }

    // create main window.
    const win = createWindow({ width: 350, height: 525, resizable: false });

    // Instantiate socket session with crimata-platorm.
    const socket = new WebSocket('socket://localhost:8080');
    socket.binaryType = 'arraybuffer';

    const initSession = (): void => {
        socket.send('hernandeze2@xavier.edu');
    }

    const sendMessage = (Event: any, payload: any): void => {
        socket.send(JSON.stringify(payload));
    }

    const sendAudio = (data: Buffer): void => {
        socket.send(data);
    }

    const receiveMessage = (message: string): void => {
      // NOTE assuming message is JSON string
      const parsed = JSON.parse(message);
      win.webContents.send('render-message', {
        message: parsed
      });
    }

    const updateRecorder = async (Event: any, record: boolean): void => {
      if (record) {
          ia.resume();
      } else {
          ia.pause();
          const audio = processAudio(audioInput);
          sendAudio(audio);
          audioInput = [];
      }
    }

    function processAudio(audioInput: Array<string>): Buffer {
        let audio = '';
        audioInput.forEach(chunk => audio += chunk);
        return  Buffer.from(audio, "base64");
    }

    const windowMount = (): void => {
        windowEmitter.emit('window-active', true);
        // ipc event handlers
        ipcMain.on('update-recorder', updateRecorder);
        ipcMain.on('send-message', sendMessage);
        ipcMain.on('auth-login', authLogin);
    }

    const windowDismount = (): void => {
         windowEmitter.emit('window-active', false);
        // TODO: Gracefully close socket connection
         ipcMain.removeAllListeners('update-recorder');
         ipcMain.removeAllListeners('send-message');
         ipcMain.removeAllListeners('auth-login');
         ipcMain.removeAllListeners('auth-user');
    }

    // socket handlers
    socket.on('connect', initSession);
    socket.on("message", receiveMessage);

    // Handle window mount and dismount.
    win.webContents.on('did-finish-load', windowMount);
    win.on("closed", windowDismount);

    let ia = new portAudio.AudioIO({
      inOptions: {
        channelCount: 1,
        sampleFormat: 16,
        sampleRate: 16000,
        deviceId: -1,
        closeOnError: false,
      }
    });
    ia.setEncoding('base64');
    ia.start();
    ia.pause();
    ia.on('error', (e: Error) => {
        console.log('Error recording audio', + e);
    });
    ia.on('data', (chunk: string) => {
      audioInput.push(chunk);
    });
}
