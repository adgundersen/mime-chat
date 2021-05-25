const portAudio = require('naudiodon');
const stream = require('stream');
const fs = require('fs');


// current config
let currentHost: number;
let currentInputDevice: number;
let currentOutputDevice: number;

// audio streams
let ai: any;
let ao: any;

// write audio here
const path = 'rawAudio.raw'
let writable = fs.createWriteStream(path);

// get info for given host api
const getHostInfo = (id: number) => {
    return portAudio.getHostAPIs().HostAPIs.filter(host =>
        host.id === id)[0];
}

// get info for given device
const getDeviceInfo = (id: number) => {
    return portAudio.getDevices().filter(device =>
        device.id === id)[0];
};

// constructor to start audio streams
const setup = () => {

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

    return new portAudio.AudioIO({
        inOptions: {
            channelCount: inputDeviceInfo.maxInputChannels,
            sampleFormat: portAudio.SampleFormat16Bit,
            sampleRate: inputDeviceInfo.defaultSampleRate,
            deviceId: inputDeviceInfo.id,
            closeOnError: false
        }
    })
    .on('error', () => console.log("input stream error"))

}

// init and start output stream
const setOutputStream = () => {

    const outputDeviceInfo = getDeviceInfo(currentOutputDevice);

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
    if (ai) {
        ai.pipe(writable);
    }
};

// remove pipe and return audio contents
const stopRead = () => {
    if (ai) {
        ai.unpipe(writable);
        return fs.readFileSync(path);
    };
};

// write a buffer of audio to stream
const write = (chunks: Buffer) => {
    const readable = new stream.Readable()
    readable.pipe(ao);
    chunks.forEach(item => readable.push(item))
};

// quit both streams
const shutdown = () => {
    if (ao) ao.quit();
    if (ai) ai.quit();
};


// run in loop and return controls
export default function audioInterface () {
    setInterval(setup, 2000);
    return {
        read,
        stopRead,
        write,
        shutdown
    }
}




