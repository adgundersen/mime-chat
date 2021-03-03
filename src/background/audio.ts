/* eslint @typescript-eslint/no-var-requires: "off" */

"use strict";

import { sendAudio } from './session'
import { ipcMain } from "electron";
import { backgroundMitt } from './emitter';
const portAudio = require('naudiodon');

let ai: typeof portAudio.AudioIO | null = null;
let ao: typeof portAudio.AudioIO | null = null;
const audioInput: Buffer[] = [];
const audioContainer = {
    input: '',
}
const audio: Buffer | null = null;
const encoding = "base64";
const audioOptions = {
    channelCount: 1,
    sampleFormat: 16,
    sampleRate: 16000,
    deviceId: -1,
    closeOnError: false,
}

backgroundMitt.once('window-active', (active: boolean) => {
    if(!active) {
        stopStream();
    }
});

// main audio function run by run.ts module.
export function initAudioIO(): void {

    if (ai != null) {
        ai.quit();
    }

    ai = new portAudio.AudioIO({ inOptions: audioOptions });

    // base64 encoding needed for google speech to text.
    ai.setEncoding(encoding);

    // pause the portAudio data flow as soon as stream is initiated.
    ai.start();
    ai.pause();

    ai.on('data', (chunk: string) => {
        // turn string base64 data into buffer object.
        audioContainer.input += chunk;
        // const buf = Buffer.from(chunk, encoding);
        // audioInput.push(buf);
    });

    if (ao != null) {
        ao.end();
    } 
    ao = new portAudio.AudioIO({ outOptions: audioOptions });
    ao.start();
}

// callback run on space bar key up and down.
const updateRecorder = (_event, record: boolean): void => {
    if (record) {
        // resume mic data flow on space bar key down.
        // while(audioInput.length) { audioInput.pop() }
        if(audioContainer.input.length) audioContainer.input = '';
        ai.resume();
    } else {
        // stop mic data flow on space bar key up.
        ai.pause();
        const buf = Buffer.from(audioContainer.input, encoding);
        sendAudio(buf);
        // clear audioInput.
        audioContainer.input = '';
        // while(audioInput.length) { audioInput.pop() }
    }
}

// listen for space key up/down event. 
ipcMain.removeAllListeners('update-recorder');
ipcMain.on('update-recorder', updateRecorder);

// play audio buffers.
export function play(input: Array<Buffer>): void {
    let i = 0;
    // format buffers into half their size to account for writable highwaterMark.
    const audio = bufSplit(input);
    // call this fuction after last audio chunk has been written.
    const callback = () => {
        // TODO: clear portAudio writable buffer on write end.
    }
    write();
    // iterate through audio array and write buffers to portAudio writable.
    function write() {
        let chunk: Buffer;
        let ok = true;

        do {
            chunk = audio[i];
            if (i === audio.length - 1) {
                // write last chunk.
                ao.write(chunk, null, callback);
            } else {
                // check for backpreassure.
                ok = ao.write(chunk, null);
            }
            i++;
        } while (i < audio.length && ok);

        if (i < audio.length) {
            // Had to stop early!
            // Write some more once it drains.
            ao.once('drain', write);
        }
    }
}

function stopStream() {
    if(ai != null) {
        ai.quit();
        ai = null;
    }
    if (ao != null) {
        ao.quit();
        ao = null;
    }
}

// utility function used by play func.
function bufSplit(input: Array<Buffer>): Array<Buffer> {
    const result: Buffer[] = [];
    input.forEach((b: Buffer) => {
        // split buffer into two.
        result.push(b.slice(0, b.length / 2), b.slice(b.length / 2, b.length));
    });
    return result;
}
