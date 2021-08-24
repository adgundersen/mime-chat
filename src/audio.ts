import { globalShortcut } from "electron";
const nodeAudio = require('@crimata/nodeaudio');

import { updateTray } from "@/tray";
import { sendMessage } from "@/session";
import { backgroundMitt, ipcEmit } from '@/composables/useEmitter';

let inputDevice: number;
let outputDevice: number;

let setStreamsId: ReturnType<typeof setTimeout>;

let playbackEl;
let writeToOBuffer = false;
let recording = false;
const chunks: Int16Array[] = [];

backgroundMitt.on("data", (int16Arr: Int16Array) => {
    if (recording) {
        chunks.push(int16Arr);
        ipcEmit("recording", int16Arr);
    }
});

backgroundMitt.on("playback", (uid: string, aplitude: number) => {
    ipcEmit("animate-playback", { uid: uid, aplitude: aplitude });
});

backgroundMitt.on("write", (status: boolean) => {
    writeToOBuffer = status;
});

const setStreams = () => {

    const defaultInput = nodeAudio.core.GetDefaultInputDevice();
    const defaultOutput = nodeAudio.core.GetDefaultOutputDevice();

    if (inputDevice !== defaultInput) {
        inputDevice = defaultInput;
        nodeAudio.core.CloseInputStream(inputDevice);
        nodeAudio.core.OpenInputStream(inputDevice);
    }

    if (outputDevice !== defaultOutput) {
        outputDevice = defaultOutput;
        nodeAudio.core.CloseOutputStream(outputDevice);
        nodeAudio.core.OpenOutputStream(outputDevice);
    }
}

const startRecording = () => {

    /* If playback is happening, we kill it */
    if (playback) nodeAudio.core.ClearOutputBuffer();

    recording = true;
    updateTray("recording", recording);
}

const stopRecording = () => {
    recording = false;
    updateTray("recording", recording);

    /* Send the data to the platform right away */
    sendMessage({
        text: false,
        audio: nodeAudio.utils.mergeChunks(chunks)
    } as Raw);
    
    chunks.length = 0;
}

export const initAudio = () => {
    nodeAudio.core.Initialize(backgroundMitt.emit.bind(backgroundMitt));
    setStreamsId = setInterval(setStreams, 2000); // sense device 

    /* Toggle recording switch with global shortcut */
    globalShortcut.register('CommandOrControl+R', () => {
        if (recording) {
            stopRecording();
        } else {
            startRecording();
        };
    });

}

export const playback = (audio: Int16Array, source: string) => {

    /* If existing playback is happening, we kill it */
    if (playback) nodeAudio.core.ClearOutputBuffer();

    const playbackEl = uid;

    nodeAudio.core.WriteToOutputStream(audio.buffer);
}

export const terminateAudio = () => {
    clearInterval(setStreamsId);
    nodeAudio.core.Terminate();
}

export const getStreamState = () => {
    let busy = false;
    if (playback || recording) {
        busy = true;
    }
    return busy;
}
