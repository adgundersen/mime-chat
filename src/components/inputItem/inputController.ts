/*
* Main logic used by inputItem component.
* Will visualize text input by default as user types.
* If user holds space bar down, input audio stream will
* be recorded and sent to the backend for analysis.
*/

import { ref, watch, onUnmounted, onMounted } from "vue";
import useMitt from "@/modules/mitt";
import { useIpc } from '@/modules/ipc';
import keyboardNameMap from "./keyBoardMaps/keyboardNameMap";
import keyboardCharMap from "./keyBoardMaps/keyboardCharMap";
import { RenderMessage, ClientMessage } from "@/types/message/index";
import { v4 as uuidv4 } from 'uuid';
import {clientMessage, renderMessage} from '@/modules/message';

let textInput: HTMLInputElement | null;
let m: RenderMessage | ClientMessage;
let uid: string;

export default function useInputController() {

    const { emitter } = useMitt();
    const { post } = useIpc();
    const isRecording = ref(false);
    const isTyping = ref(false);
    const input = ref("");

    // send message on ENTER.
    const onEnter = () => {

        if (input.value) {
            // remove first character of input.
            const text = input.value.substring(1);

            uid = uuidv4();

            m = renderMessage(text, false, "sf", uid);

            // render user message.
            emitter.emit("self-message", m);

            m = clientMessage(m.content.text, m.content.audio, uid);

            // send message to backend.
            post('client-message', m);

            // reset text input.
            if (textInput) textInput.value = ''; 
            input.value = " ";
        }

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

    // stop stream recording and render audio message on space key up event.
    const onKeyUp = (e: KeyboardEvent) => {
        if (e.key === " " && isRecording.value) {

            isRecording.value = false;

            uid = uuidv4();

            // render audio message.
            m = renderMessage("", false, "sf", uid);
            emitter.emit("self-message", m);

            // stop stream recording.
            post('update-recorder', {
                isRecording: isRecording.value,
                uid
            }); 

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

        // 
        if (prevInput !== "" || prevInput.length > 0) {
            if (!isRecording.value) {
                isTyping.value = true;
            }
            return;
        }

        //
        if (input === " " && isRecording.value === false) {
            isTyping.value = false;
            isRecording.value = true;
            post('update-recorder', {
                isRecording: isRecording.value,
                uid: null
            });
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
