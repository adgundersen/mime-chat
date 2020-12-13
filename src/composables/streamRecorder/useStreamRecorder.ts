import {Ref} from '@/types/vueRef/index';
import { ref } from 'vue';
export default function useStreamRecorder(render: Ref<boolean>) {
    let streamRecorder: MediaRecorder;
    const chunks: Blob[] = [];

    // window.AudioContext = window.AudioContext;
    const audioContext = new AudioContext();
    const analyzer = audioContext.createAnalyser();
    analyzer.fftSize = 2048;
    const dataArray = new Uint8Array(analyzer.frequencyBinCount);

    const initRecorder = async () => {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        streamRecorder = new MediaRecorder(stream);
        streamRecorder.ondataavailable = (e: any) => { chunks.push(e.data) }
        streamRecorder.onstop = (e: any) => {
            // send audio to BE
            const audioBlob = new Blob(chunks, { 'type': 'audio/ogg; codecs=opus' });
        }
        return {
            streamRecorder
        }
    }

    interface AmplitudePath {
        id: string;
        name: string;
        d: string;
        transform: string;
    }

    const createAudioPath = (a: number, offset: number) => {
        const identifier = `path_${offset}`
        const path: AmplitudePath = {
           id: identifier,
           name: identifier,
           d: `M0,25v${-a}`,
           transform: `translate(${offset} 0)`
        }
         return path;
    }

    const xInitial = 24;
    const xFinal = 640;

    function visualize(w: Ref<number>, p: Ref<number>, paths: Ref<any>) {

        const amplitude = () => {
            const dataView = dataArray.slice(xInitial, xFinal);
            const sum = dataView.reduce((a, b) => a + b);
            const average = sum / dataView.length;
            const scaled = average * 0.45; 
            return scaled;
        }

        function draw() {
            if (!render.value) {
               return;
            }
            requestAnimationFrame(draw);
            analyzer.getByteFrequencyData(dataArray);

            // max-width
            if (w.value === 300) {
                return;
            }

            // increase width as time passes

            // get amplitude
            const a = amplitude();

            if (a > 1) {

                w.value++;
                p.value += 5;
                console.log(a)
                const path = createAudioPath(a, p.value);
                paths.value.push(path)
            }

            // create path item
        }
        draw();
    }

    function renderStream(s: MediaStream, w: Ref<number>, pathOffset: Ref<number>, paths: Ref<any>) {
        const source = audioContext.createMediaStreamSource(s);
        source.connect(analyzer);
        visualize(w, pathOffset, paths);
    }

    return {
        initRecorder,
        renderStream
    }
}
