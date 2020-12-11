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
    analyzer.fftSize = 256;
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

    function visualize(canvas:any, canvasCtx: any, w: any) {
        const WIDTH = canvas.width;
        const HEIGHT = canvas.height;
        function drawAlt() {
            if (!render.value) {
               return;
            }
            const drawVisual = requestAnimationFrame(drawAlt);
            analyzer.getByteFrequencyData(dataArrayAlt);

            // canvasCtx.fillStyle = 'rgb(0, 0, 0)';
            // canvasCtx.fillRect(0, 0, WIDTH, HEIGHT);
            var barWidth = (WIDTH / bufferLengthAlt) * 5;
            var barHeight;
            var x = 0;

            // max-width
            if (canvas.width === 190) {
                return;
            }

            // increase width and center as time passes
            canvas.width++;
            const center = 175 -  canvas.width / 2;
            w.value= center;

            // fill bubble with frequency bar
            for(var i = 0; i < bufferLengthAlt; i++) {
              barHeight = dataArrayAlt[i];
              canvasCtx.fillStyle = 'rgb(' + (barHeight+100) + ',50,50)';
              canvasCtx.fillRect(x,HEIGHT-barHeight/2,barWidth,barHeight/2);
              x += barWidth + 1;
            }
        }
        drawAlt();
    }

    function handleStream(s: MediaStream, c: HTMLCanvasElement, w: any) {
        source = audio_context.createMediaStreamSource(s);
        source.connect(analyzer);
        const canvasCtx = c.getContext('2d');
        visualize(c, canvasCtx, w);
    }

    return {
        initRecorder,
        handleStream
    }
}
