import anime from "animejs";
import { onMounted, onUnmounted, ref, Ref } from "vue";
import useMitt from "@/modules/mitt";
import { useIpc } from '@/modules/ipc';
import keyboardNameMap from "../keyBoardMaps/keyboardNameMap";
import { renderMessage } from '@/modules/message';


function showRecIcon () {

    anime({
        targets: '#recIcon',
        opacity: [0, 0.75],
        scale: [0.0, 1],
        duration: 250,
        easing: 'linear', 
    })

}

function hideRecIcon () {

    anime({
        targets: '#recIcon',
        opacity: [0.75, 0],
        scale: [1, 0],
        duration: 250,
        easing: 'linear', 
    })

}


export default function useAudioInputController (typing: Ref) {

    // For sending messages.
    const { post } = useIpc();
    const { emitter } = useMitt();

    // Keepp track of when we are recording.
    const recording = ref(false);

    //---Callbacks-----------------------------------------------

    const onKeyDown = (e: KeyboardEvent) => {
        const cmd = keyboardNameMap[e.keyCode];
        // console.log(cmd)

        // Start recording on space bar.
        if (cmd == "SPACE" && !recording.value && !typing.value) {

            post('update-recorder', {
                isRecording: true,
                uid: null
            });

            showRecIcon()
            recording.value = true;
            console.log("Recording...")

        }

    }

    const onKeyUp = (e: KeyboardEvent) => {
        const cmd = keyboardNameMap[e.keyCode];

        // Stop recording on space up.
        if (cmd == "SPACE" && recording.value) {

            // Render audio immediately.
            const message = renderMessage("", "", "", "sf")
            emitter.emit("self-message", message);

            const audio = invoke('update-recorder', {
                isRecording: false,
                uid: message.uid
            });

            hideRecIcon()
            recording.value = false;
            console.log("Stopping record...")

        }

    }

    //-----------------------------------------------------------

    onMounted(() => {
        window.addEventListener("keydown", onKeyDown);
        window.addEventListener("keyup", onKeyUp);
    })

    onUnmounted(() => {
        window.removeEventListener("keydown", onKeyDown);
        window.removeEventListener("keyup", onKeyUp);
    });


    return {
        recording
    }

}
