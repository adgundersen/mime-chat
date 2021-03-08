/*
* Controls which input to visualize
* Will visualize text input by default as user types or
* if user holds space bar down, input audio stream
* will be visualized & recorded
*/

import { ref, watch, onUnmounted, onMounted } from "vue";
import useKeyDownHandler from "@/modules/keyDownHandler/useKeyDownHandler";
import useMitt from "@/modules/mitt";
import { useIpc } from '@/modules/ipc';

export default function useInputController() {
    const isRecording = ref(false);
    const isTyping = ref(false);
    const { emitter } = useMitt();
    const { post } = useIpc();

    // send message on ENTER
    const enterCallback = (input: string) => {

        const message = {
            audio: 0,
            text: input
        };

        // trigger send animation
        emitter.emit("animate-send");

        // send message to backend
        if (input) post('message', message);
    }

    const { keyDownHandler, input } = useKeyDownHandler(enterCallback);

    // stops stream recording on space key up
    function keyupHandler(e: any) {
        if (e.key === " " && isRecording.value) {

            isRecording.value = false;
            post('update-recorder', isRecording.value);
            input.value = ''
        }
    }

    onMounted(async () => {
        // add window event keyboard listeners
        window.addEventListener("keydown", keyDownHandler);
        window.addEventListener('keyup', keyupHandler);
    })

    onUnmounted(() => {
        window.removeEventListener("keydown", keyDownHandler);
        window.removeEventListener("keyup", keyupHandler);
    });

    // determine whether to render text or audio based one the keyboard input
    watch(input, (input, prevInput) => {
        if (prevInput !== "" || prevInput.length > 0) {
            if (!isRecording.value) {
                isTyping.value = true;
            }
            return;
        }
        if (input === " " && isRecording.value === false) {
            // isTyping.value = false;
            isRecording.value = true;
            post('update-recorder', isRecording.value);
            return;
        }
        isTyping.value = true;
    });

    return {
        input,
        isRecording,
        isTyping
    }

}
