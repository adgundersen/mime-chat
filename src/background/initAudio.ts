import { ipcMain } from "electron";
import audioInterface from "@/modules/audio";

export default function initAudioIO () {
    console.log('[AUDIO]initializing audio');

    // initialize the audio interface
    const { read, stopRead, write, shutdown } = audioInterface();

    ipcMain.on("start-recording", read);

    ipcMain.on("shutdown-audio", shutdown);

    ipcMain.handle("stop-recording", () => {
        return stopRead();
    });

}