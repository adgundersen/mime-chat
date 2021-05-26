import { ipcMain } from "electron";
import electronAudio from "@/modules/electron-audio";

export default function initAudioIO () {

    console.log('[AUDIO]initializing audio');

    // initialize the audio interface
    const { 
        read, 
        stopRead, 
        write, 
        shutdown 
    } = electronAudio();

    // event driven controls

    // begin capuring audio from input stream
    ipcMain.on("start-recording", () => {
        console.log("[AUDIO]Reading...");
        read();
    });

    // write a string of audio to the output stream
    ipcMain.on("write-audio", (_e: any, audio: string) => write(audio));

    // close the audio streams
    ipcMain.on("shutdown-audio", shutdown);

    // stop capturing audio and return it to caller
    ipcMain.handle("stop-recording", () => {
        console.log("[AUDIO]Stopping read...");
        const audio = stopRead();
        return audio;
    });

}