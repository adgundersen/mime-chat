const portAudio = require('naudiodon');
const stream = require('stream');
const fs = require('fs');

import { AudioData } from "@/types";


// split Buffer into an array of len-sized Buffers
const bufSplit = (buf: Buffer, len: number) => {
    const chunks = [];
    let i = 0;
    let L = len;

    while(i < buf.byteLength) {
      chunks.push(buf.slice(i, L));
      i = L;
      L += len;
    }

    return chunks;
}


export default function electronAudio () {

    // current config
    let currentHost: number;
    let currentInputDevice: number;
    let currentOutputDevice: number;

    // audio streams
    let ai: any;
    let ao: any;

    // write audio here
    let record = false;
    let readAudio = '';

    console.log(portAudio.getHostAPIs());

    // get info for given host api
    const getHostInfo = (id: number) => {
        return portAudio.getHostAPIs().HostAPIs.filter((host: any) =>
            host.id === id)[0];
    }

    // get info for given device
    const getDeviceInfo = (id: number) => {
        return portAudio.getDevices().filter((device: any) =>
            device.id === id)[0];
    };

    // constructor to start audio streams
    const setup = () => {
        console.log("Checking audio devices.");

        currentHost = portAudio.getHostAPIs().defaultHostAPI;
        const hostInfo = getHostInfo(currentHost);

        if (currentInputDevice !== hostInfo.defaultInput) {
            currentInputDevice = hostInfo.defaultInput;
            ai = setInputStream();
            ai.start();
        }

        if (currentOutputDevice !== hostInfo.defaultOutput) {
            currentOutputDevice = hostInfo.defaultOutput;
            ao = setOutputStream()
            ao.start();
        }

    };

    // init and start input stream
    const setInputStream = () => {

        const inputDeviceInfo = getDeviceInfo(currentInputDevice);
        console.log(inputDeviceInfo);

        return new portAudio.AudioIO({
            inOptions: {
                channelCount: inputDeviceInfo.maxInputChannels,
                sampleFormat: portAudio.SampleFormat16Bit,
                sampleRate: inputDeviceInfo.defaultSampleRate,
                deviceId: inputDeviceInfo.id,
                closeOnError: false
            }
        })
        .setEncoding("hex")
        .on('error', () => console.log("input stream error"))
        .on('data', (chunk: Buffer) => {
            console.log("data")
            if (record) readAudio += chunk.toString();
        });

    }

    // init and start output stream
    const setOutputStream = () => {

        const outputDeviceInfo = getDeviceInfo(currentOutputDevice);
        console.log(outputDeviceInfo);

        return new portAudio.AudioIO({
            outOptions: {
                channelCount: outputDeviceInfo.maxOutputChannels,
                sampleFormat: portAudio.SampleFormat16Bit,
                sampleRate: outputDeviceInfo.defaultSampleRate,
                deviceId: outputDeviceInfo.id,
                closeOnError: false
            }
        })
        .on('error', () => console.log("output stream error"))
        
    }

    // pipe ai to writable
    const read = () => {
        record = true;
    };

    // remove pipe and return audio contents
    const stopRead = (): AudioData => {
        const deviceInfo = getDeviceInfo(currentInputDevice);

        const audio: AudioData = {
            hex: readAudio,
            channels: deviceInfo.maxInputChannels,
            fs: deviceInfo.defaultSampleRate
        }

        record = false;
        readAudio = '';

        return audio;
    };

    // write a string of audio to stream
    const write = (audio: string) => {

        // convert audio into chunks of buffers
        const chunks = bufSplit(
            Buffer.from(audio, 'hex'),
            8192 // chunk size
        );

        // write the chunks
        const readable = new stream.Readable()
        readable.pipe(ao);
        chunks.forEach(chunk => readable.push(chunk))

    };

    // quit both streams
    const shutdown = () => {
        if (ao) ao.quit();
        if (ai) ai.quit();
    };

    // run
    setInterval(setup, 2000);

    return {
        read,
        stopRead,
        write,
        shutdown
    };

}