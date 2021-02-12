"use strict";
/* eslint @typescript-eslint/no-var-requires: "off" */
import { sendMessage } from './session'
const portAudio = require('naudiodon');

let ia: typeof portAudio.AudioIO;
let audioInput: string[] = [];

function processAudio(audioInput: Array<string>): Buffer {
    let audio = '';
    audioInput.forEach(chunk => audio += chunk);
    return  Buffer.from(audio, "base64");
}

export const updateRecorder = (_event, record: boolean): void => {
  if (record) {
      ia.resume();
  } else {
      ia.pause();
      const audio = processAudio(audioInput);
      sendMessage(audio);
      audioInput = [];
  }
}

export const initRecorder = () => {

    if (!ia) {
        ia = new portAudio.AudioIO({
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
}


