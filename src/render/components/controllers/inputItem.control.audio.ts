import anime from "animejs";
import { useIpc } from '@/modules/ipc';
import { onMounted, onUnmounted, ref, Ref } from "vue";
import { postMessage } from "@/ipc/session";
import { newMessage, animateAudioInput } from "./helpers";
import { invokeStopRecord, postAudioChunk } from "@/ipc/audio";

export default function useAudioInputController (typing: Ref) {

    const recording = ref(false);
    let mediaRecorder: MediaRecorder;

    const { show, hide } = animateAudioInput();

    // initialize audio
    const conf = {audio: true, video: false}
    navigator.mediaDevices.getUserMedia(conf).then((stream: MediaStream) => {

        const options = {mimeType: 'audio/webm'};
        mediaRecorder = new MediaRecorder(stream, options);

        // post any mew audio to backend
        mediaRecorder.addEventListener('dataavailable', (e: BlobEvent) => {
            e.data.arrayBuffer().then((buff: ArrayBuffer) => {
                postAudioChunk(buff);
            });
        });

        // get audio and post new message to backend
        mediaRecorder.addEventListener('stop', (_e: Event) => {
            invokeStopRecord().then((audio: ArrayBuffer[] | Error) => {
                console.log(audio);
                // postMessage(newMessage({audio: audio}));
            });
        });

    });

    // start recording on space bar
    const record = () => {
        console.log("INPT:Capturing audio...")
        mediaRecorder.start();
        recording.value = true;
        show()
    }

    // stop recording and send on release
    const stop = () => {
        console.log("INPT:Stopping record.")
        mediaRecorder.stop();
        recording.value = false;
        hide();
    }

    const onKeyDown = (e: KeyboardEvent) => {
        if (e.keyCode == 32 && !typing.value) record();
    }

    const onKeyUp = (e: KeyboardEvent) => {
        if (e.keyCode == 32 && recording.value) stop();
    }

    //-----------------------------------------------------------

    onMounted(() => {
        window.addEventListener("keydown", onKeyDown);
        window.addEventListener("keyup", onKeyUp);
    });

    onUnmounted(() => {
        window.removeEventListener("keydown", onKeyDown);
        window.removeEventListener("keyup", onKeyUp);
    })

    return {
        recording
    }

}
