
"use strict";

import { ipcMain, IpcMainInvokeEvent, IpcMainEvent } from "electron";
import { fetchAudioInput, toggleRecord } from "@/background/audio";


// Toggles record to true to begin capturing chunks.
const onRecordingStart = (
    _event: IpcMainEvent,
    _payload: null
): void => {

    console.log('[IPC]: start-recording');

    toggleRecord();
};


// Returns recorded audio to frontend and sets record to false.
const onRecordingStop = async (
    _event: IpcMainInvokeEvent,
    _payload: null
): Promise<Error | string> => {

    console.log('[IPC]: stop-recording');

    return await fetchAudioInput()
};


export default function useAudioListeners(): void {

    ipcMain.removeAllListeners("start-recording");
    ipcMain.on("start-recording", onRecordingStart);

    ipcMain.removeHandler("stop-recording");
    ipcMain.handle("stop-recording", onRecordingStop);

}
