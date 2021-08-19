const nodeAudio = require('@crimata/nodeaudio');
import { globalShortcut } from "electron";
import { backgroundMitt, ipcEmit } from '@/composables/useEmitter';

let inputDevice: number;
let outputDevice: number;

let setStreamsId: ReturnType<typeof setTimeout>;

let recording = false;
const chunks: Int16Array[] = [];

// backgroundMitt.on("data", (int16Arr: Int16Array) => {
//     if (recording) {
//         chunks.push(int16Arr);
//         ipcEmit("recording", int16Arr); // for recording animation
//     }
// });

// const setStreams = () => {

//     const defaultInput = nodeAudio.GetDefaultInputDevice();
//     const defaultOutput = nodeAudio.GetDefaultOutputDevice();

//     if (inputDevice !== defaultInput) {
//         inputDevice = defaultInput;
//         nodeAudio.CloseInputStream(inputDevice);
//         nodeAudio.OpenInputStream(inputDevice);
//     }

//     if (outputDevice !== defaultOutput) {
//         outputDevice = defaultOutput;
//         nodeAudio.CloseOutputStream(outputDevice);
//         nodeAudio.OpenOutputStream(outputDevice);
//     }
// }

// const startRecording = () => {
//     recording = true;
// }

// const stopRecording = () => {
//     recording = false;
//     const audio: Int16Array = nodeAudio.MergeChunks(chunks);
//     backgroundMitt.emit("audio", audio); // emit audio event
//     chunks.length = 0;
// }

export const initAudio = () => {
    // nodeAudio.Initialize(backgroundMitt.emit.bind(backgroundMitt));
    // setStreamsId = setInterval(setStreams, 2000); // sense device 

    const ret = globalShortcut.register('CommandOrControl+R', () => {
        console.log('Toggle record...');
    });

    if (!ret) {
        console.log('registration failed');
    }

    // Check whether a shortcut is registered.
    console.log(globalShortcut.isRegistered('CommandOrControl+R'));

}

// export const playback = (audio: Int16Array) => {
//     console.log("Playing audio");
//     // nodeAudio.WriteToOutputStream(audio);
// }

// export const terminateAudio = () => {
//     console.log("Terminating audio");
//     // clearInterval(setStreamsId);
// }