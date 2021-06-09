
"use strict";

import { ipcMain, IpcMainInvokeEvent, IpcMainEvent } from "electron";
import { collect, flush } from "@/composbales/audio";

// handle the new audio data
const onAudioChunk = (
    _e: IpcMainEvent,
    payload: ArrayBuffer
) => {
    console.log('[IPC]: audio-buffer');
    collect(payload);
}

// Returns recorded audio to frontend and sets record to false.
const onGetAudio = async (
    _event: IpcMainInvokeEvent,
    _payload: null
): Promise<Error | ArrayBuffer[]> => {
    console.log('[IPC]: stop-recording');
    return await flush()
};


export default function useAudioListeners(): void {

    ipcMain.removeAllListeners("audio-chunk");
    ipcMain.on("audio-chunk", onAudioChunk);

    ipcMain.removeHandler("get-audio");
    ipcMain.handle("get-audio", onGetAudio);

}
