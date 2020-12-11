export default function useAudioRenderer(stream: MediaStream) {
    const audioCtx = new (window.AudioContext)();
    const analyzer = audioCtx.createAnalyser();
    const source = audioCtx.createMediaStreamSource(stream);
    source.connect(analyzer);

    analyzer.fftSize = 2048;
    const xInitial = 24;
    const xFinal = 640;
    analyzer.minDecibels = -90;
    analyzer.smoothingTimeConstant = 0.85;
    const dataArray = new Uint8Array(analyzer.frequencyBinCount);
    // const sampleRate = 16000;

    const renderAudio = (audio: Float32Array, sampleRate: number) => {

        // step 2: source audio frequency {ffft} data
        const buffer = audioCtx.createBuffer(1, audio.length, sampleRate);
        buffer.copyToChannel(audio, 0, 0);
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
        return average;
    }

    return {
        renderAudio
    }
}
