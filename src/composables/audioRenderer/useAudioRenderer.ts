export default function useAudioRenderer() {
    const audioCtx = new (window.AudioContext)();
    const analyzer = audioCtx.createAnalyser();
    analyzer.fftSize = 2048;
    const xInitial = 24;
    const xFinal = 640;
    // analyzer.minDecibels = -90;
    analyzer.smoothingTimeConstant = 0.85;
    const dataArray = new Uint8Array(analyzer.frequencyBinCount);
    const sampleRate = 16000;

    function convertBlock(buffer: ArrayBuffer): Float32Array {
        // incoming data is an ArrayBuffer
        const incomingData = new Uint8Array(buffer); // create a uint8 view on the ArrayBuffer
        const l = incomingData.length; // length, we need this for the loop
        const outputData = new Float32Array(incomingData.length); // create the Float32Array for output
        for (let i = 0; i < l; i++) {
            outputData[i] = (incomingData[i] - 128) / 128.0; // convert audio to float
        }
        return outputData; // return the Float32Array
    }

    const getAudioFrequencyData = () => {

    }

    const renderAudio = (payload) => {

        // step 1: convert audio from Uint8 to Float32Array
        const floatArray = convertBlock(payload.audio.buffer);

        // step 2: source audio frequency {ffft} data
        const buffer = audioCtx.createBuffer(1, floatArray.length, sampleRate);
        buffer.copyToChannel(floatArray, 0, 0);
        const source = audioCtx.createBufferSource();
        source.buffer = buffer;
        source.connect(analyzer);
        source.start();
        analyzer.getByteFrequencyData(dataArray);

        // step 3: process audio frequency data
        const dataView = dataArray.slice(xInitial, xFinal);
        const sum = dataView.reduce((a, b) => a + b);
        const average = sum / dataView.length;
        const scaled = average / 255;
        const zeroed = scaled - 0.6;
        return zeroed;
    }

    return {
        renderAudio
    }
}
