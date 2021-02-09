import { createWindow } from './createWindow';
import { ipcMain  } from "electron";
import { initSession, sendMessage} from './session';
import { windowEmitter } from './windowEmitter';
import { authUser, authLogin } from './auth';
const portAudio = require('naudiodon');

interface ipcRendererPayload {
    endpoint: string;
    message: any;
}

/*
 * The main function will be run after electron app is ready.
 */
export function main(): void {

    // Instantiate socket session with crimata-platorm.
    initSession();

    // mount auth-user listener
    ipcMain.on('auth-user', authUser);

    // create main window.
    const win = createWindow({ width: 350, height: 525, resizable: false });


    windowEmitter.on('ipc-renderer', (payload: ipcRendererPayload) => {
        win.webContents.send(payload.endpoint, {
          message: payload.message
        });
    });

    const handleIpcRender = (event: any, arg: any) => {
        sendMessage(arg)
    }

    const windowMount = (): void => {
        windowEmitter.emit('window-active', true);
        // ipc event handlers
        ipcMain.on('send-message', handleIpcRender);
        ipcMain.on('auth-login', authLogin);
    }

    const windowDismount = (): void => {
         windowEmitter.emit('window-active', false);
        // TODO: Gracefully close socket connection
         ipcMain.removeAllListeners('send-message');
         ipcMain.removeAllListeners('auth-login');
         ipcMain.removeAllListeners('auth-user');
    }

    // Handle window mount and dismount.
    win.webContents.on('did-finish-load', windowMount);
    win.on("closed", windowDismount);

    // TODO: FIX recorder restart bug
    // let audioInput: string[] = [];
    // const updateRecorder = async (Event: any, record: boolean): void => {
    //   if (record) {
    //       ia.resume();
    //   } else {
    //       ia.pause();
    //       const audio = processAudio(audioInput);
    //       sendAudio(audio);
    //       audioInput = [];
    //   }
    // }

    // function processAudio(audioInput: Array<string>): Buffer {
    //     let audio = '';
    //     audioInput.forEach(chunk => audio += chunk);
    //     return  Buffer.from(audio, "base64");
    // }

    // const ia = new portAudio.AudioIO({
    //   inOptions: {
    //     channelCount: 1,
    //     sampleFormat: 16,
    //     sampleRate: 16000,
    //     deviceId: -1,
    //     closeOnError: false,
    //   }
    // });
    // ia.setEncoding('base64');
    // ia.start();
    // ia.pause();
    // ia.on('error', (e: Error) => {
    //     console.log('Error recording audio', + e);
    // });
    // ia.on('data', (chunk: string) => {
    //   audioInput.push(chunk);
    // });
}
