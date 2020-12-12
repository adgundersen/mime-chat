import { watch, ref, inject } from "vue";
import useAudioRenderer from "@/composables/audioRenderer/useAudioRenderer";
import AnimeFunc from "@/types/animejs/index";
export default function useStreamRecorder(render: any) {
    let streamRecorder: MediaRecorder;
    const chunks: Blob[] = [];

    // imports animejs safely
    let anime: AnimeFunc;
    const animeInject: AnimeFunc | undefined = inject("animejs");
    if (animeInject) anime = animeInject;

    window.AudioContext = window.AudioContext;
    let audio_context = new AudioContext();
    const analyzer = audio_context.createAnalyser();
    analyzer.fftSize = 2048;
    var bufferLengthAlt = analyzer.frequencyBinCount;
    var dataArrayAlt = new Uint8Array(bufferLengthAlt);

    let source: any;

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

    function visualize(w: any) {

        function drawAlt() {
            if (!render.value) {
               return;
            }
            const drawVisual = requestAnimationFrame(drawAlt);
            analyzer.getByteTimeDomainData(dataArrayAlt);

            // max-width
            if (w.value === 190) {
                return;
            }

            // increase width and center as time passes
            w.value++;
            const center = 175 -  w.value / 2;
            // w.value= center;
        }
        drawAlt();
    }

    function handleStream(s: MediaStream, w: any) {
        source = audio_context.createMediaStreamSource(s);
        source.connect(analyzer);
        visualize(w);
    }

    return {
        initRecorder,
        handleStream
    }
}
