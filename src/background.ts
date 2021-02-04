"use strict";
import {initApp} from './background/initApp';
import {Recorder} from './background/recorder';
// const portAudio = require('naudiodon');


// NOTE Program Begins Here
(async () => {

    const isDevelopment = process.env.NODE_ENV !== "production";

    // const recorder = new Recorder({
    //     channelCount: 1,
    //     sampleFormat: portAudio.SampleFormat16Bit,
    //     sampleRate: 16000,
    //     deviceId: -1, // Use -1 or omit the deviceId to select the default device
    //     closeOnError: true
    // }, 'binary');

    try {
        // await authenticate method
        initApp(isDevelopment);
    } catch (e) {
        console.log("Error", e);
    }

})();