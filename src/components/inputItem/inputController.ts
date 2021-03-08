/*
* Controls which input to visualize
* Will visualize text input by default as user types or
* if user holds space bar down, input audio stream
* will be visualized & recorded
*/

import { ref, watch, onUnmounted, onMounted } from "vue";
import useMitt from "@/modules/mitt";
import { useIpc } from '@/modules/ipc';
import keyboardNameMap from "./keyBoardMaps/keyboardNameMap";
import keyboardCharMap from "./keyBoardMaps/keyboardCharMap";

let textInput: HTMLInputElement | null;

export default function useInputController() {

    const { emitter } = useMitt();
    const { post } = useIpc();
    const isRecording = ref(false);
    const isTyping = ref(false);
    const input = ref("");

    // send message on ENTER
    const onEnter = () => {

        const message = {
            audio: 0,
            text: input.value
        };

        // trigger send animation
        emitter.emit("animate-send");

        // send message to backend
        if (input.value) post('message', message);
    }

    // update input on keydown event & listen for special commands.
    const onKeyDown = (e: KeyboardEvent) => {
        if (textInput) textInput.focus();

        // keyboardCharMap is an array of arrays, with each inner
        // array having 2 columns - un-shifted, and shifted values.
        // iCol = 0 is the un-shifted value, while iCol=1 is the shifted value.
        // See the "keyboardCharMap" module for possible keys.
        // MODIFY keyboardCharMap to suit your needs if you want
        //    more/less/different characters to be considered "printable".
        let iCol = 0;
        if (e.shiftKey) {
          iCol = 1;
        }
        const ch = keyboardCharMap[e.keyCode][iCol];

        // Optionally do things with non-printables,
        // like CR, ESC, Backspace, LF, Tab, Arrows, F1-F24, etc.
        // See the arrary "keyboardNameMap" module for possible keys.
        const cmd = keyboardNameMap[e.keyCode];
        switch (cmd) {
          case "ENTER":
            onEnter();
            if (textInput) textInput.value = ''
            input.value = " ";
            break;
          case "BACK_SPACE":
            input.value = input.value.slice(0, -1);
            break;
          case "ESCAPE":
            if (textInput) textInput.value = ''
            input.value = "";
            break;
          default:
            input.value += ch;
        }
    }

    // stops stream recording on space key up event.
    const onKeyUp = (e: KeyboardEvent) => {
        if (e.key === " " && isRecording.value) {

            isRecording.value = false;
            post('update-recorder', isRecording.value);
            input.value = ''
        }
    }

    onMounted(() => {
        textInput = document.getElementById('textInput') as HTMLInputElement;
        // add window event keyboard listeners        
        window.addEventListener("keydown", onKeyDown);
        window.addEventListener('keyup', onKeyUp);
    })

    onUnmounted(() => {
        window.removeEventListener("keydown", onKeyDown);
        window.removeEventListener("keyup", onKeyUp);
    });

    // watch keyboard input & update current state.
    watch(input, (input, prevInput) => {
        if (prevInput !== "" || prevInput.length > 0) {
            if (!isRecording.value) {
                isTyping.value = true;
            }
            return;
        }
        if (input === " " && isRecording.value === false) {
            isTyping.value = false;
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
