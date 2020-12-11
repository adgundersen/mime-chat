import { watch } from "vue";
import useAudioRenderer from "@/composables/audioRenderer/useAudioRenderer";
export default function useStreamRecorder(record: any) {
    let streamRecorder: MediaRecorder;
    const chunks: Blob[] = [];

    window.AudioContext = window.AudioContext;
    let audio_context = new AudioContext();
    const analyzer = audio_context.createAnalyser();
    analyzer.fftSize = 256;
    var bufferLengthAlt = analyzer.frequencyBinCount;
    var dataArrayAlt = new Uint8Array(bufferLengthAlt);

    let source;


    const initRecorder = async () => {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        handleStream(stream);
        streamRecorder = new MediaRecorder(stream);
        streamRecorder.ondataavailable = (e: any) => { chunks.push(e.data) }
        streamRecorder.onstop = (e: any) => {
            const audioBlob = new Blob(chunks, { 'type': 'audio/ogg; codecs=opus' });
            // do something with blob
        }
        return {
            streamRecorder
        }
    }

    interface Window {
        AudioContext: any;
        webkitAudioContext: any;
    }

    interface Event {
        inputBuffer: AudioBuffer;
    }

    let bufferLen = 4096;
    let numChannels = 1;
    function visualize() {

        function drawAlt() {

            const drawVisual = requestAnimationFrame(drawAlt);
            analyzer.getByteFrequencyData(dataArrayAlt);

            for (var i = 0; i < bufferLengthAlt; i++) {
                console.log(dataArrayAlt[i])
            }
        }
        drawAlt();
    }

    function handleStream(stream: MediaStream) {
        source = audio_context.createMediaStreamSource(stream);
        source.connect(analyzer);
        visualize();
        //
        // const context = source.context;
        // const sampleRate = context.sampleRate;

        // const node = context.createScriptProcessor.call(
        //     context,
        //     bufferLen,
        //     numChannels,
        //     numChannels
        // );

        // source.connect(node);

        // node.onaudioprocess = (e: Event) => {
        //     const inputBuffer = new Float32Array(bufferLen);

        //     e.inputBuffer.copyFromChannel(inputBuffer, 0);

        //     // const int16 = new Int16Array(inputBuffer.buffer);

        //     // window.postMessage(
        //     //     {
        //     //         myTypeField: "handle-audio-stream",
        //     //         audioData: int16
        //     //     },
        //     //     "*"
        //     // );
        // };

        // watch(record, (rec) => {
        //     if (rec) {
        //         node.connect(context.destination);
        //     } else {
        //         node.disconnect(context.destination);
        //     }
        // })
    }

    return {
        initRecorder
    }
}
