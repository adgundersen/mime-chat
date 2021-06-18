
"use strict";

import { ipcMain, IpcMainInvokeEvent, IpcMainEvent } from "electron";
import { collect, flush } from "@/composbales/audio";
import { IpcHandler } from "@/composables/useIpcMain";

const AUDIO_CHUNK_CHANNEL = 'audio-chunk';
const GET_AUDIO_CHANNEL = 'get-audio';

// handle the new audio data
const onAudioChunk = (
    _e: IpcMainEvent,
    payload: ArrayBuffer
) => {
    console.log('[IPC]: audio-buffer');
    collect(payload);
}

const getAudioHandler = new IpcHandler({
    channel: GET_AUDIO_CHANNEL,
    handlerCallback: flush
});


export default function useAudioListeners(): void {

    ipcMain.removeAllListeners("audio-chunk");
    ipcMain.on("audio-chunk", onAudioChunk);

}
