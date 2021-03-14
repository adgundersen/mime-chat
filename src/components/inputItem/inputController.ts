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
import anime from "animejs";
import { clientMessage, renderMessage } from '@/modules/message';

let textInput: HTMLInputElement | null;

// Animation functions for text input element.
function expandInput() {
  anime({
    targets: textInput,
    width: ['0px', '150px'],
    duration: 500,
    easing: 'easeOutExpo', 
  })
}

function retractInput() {
  anime({
    targets: textInput,
    width: ['150px', '0px'],
    duration: 500,
    easing: 'easeOutExpo', 
    begin: function() {
       if (textInput) textInput.blur();
    }
  })        
}

export default function useInputController() {

    const { emitter } = useMitt();
    const { post } = useIpc();
    const isRecording = ref(false);
    const isTyping = ref(false);
    const input = ref("");
    const capsLock = ref(false);

    // Utility function to render message.
    const render = (text: string, audio: boolean | string, context: string, modifier: string): string => {
        const m = renderMessage({ text, audio, context, modifier });
        emitter.emit("self-message", m);
        console.log(m.time)
        return m.uid;
    }

    // send message on ENTER.
    const onEnter = () => {

        if (input.value) {

            // Render the message immediately and get its unique id.
            const uid = render(input.value, false, "", "sf");

            // Then send it to the backend for processing.
            const clientM = clientMessage(input.value, false, uid);
            post('client-message', clientM);

            // Reset the text input.
            if (textInput) textInput.value = ''; 
            input.value = " ";
        }

    }

    // update input on keydown event & listen for special commands.
    const onKeyDown = (e: KeyboardEvent) => {
        if (textInput) {
            textInput.focus();
            textInput.value = input.value;
        }

        // keyboardCharMap is an array of arrays, with each inner
        // array having 2 columns - un-shifted, and shifted values.
        // iCol = 0 is the un-shifted value, while iCol=1 is the shifted value.
        // See the "keyboardCharMap" module for possible keys.
        // MODIFY keyboardCharMap to suit your needs if you want
        //    more/less/different characters to be considered "printable".
        let iCol = 0;
        if (e.shiftKey || capsLock.value) {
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
          case "CAPS_LOCK":
            capsLock.value = true;
            break;                        
          case "ESCAPE":
            if (textInput) textInput.value = ''
            input.value = "";
            break;
          default:
            input.value += ch;
            input.value.trim();
            break;
        }

    }

    // stop stream recording and render audio message on space key up event.
    const onKeyUp = (e: KeyboardEvent) => {
        if (e.key === " " && isRecording.value) {

            isRecording.value = false;

            // // Render the message immediately and get its unique id.
            const uid = render("", "", "", "sf");
            // Notify main process to stop recording and send send audio to backend for analysis.
            post('update-recorder', {
                isRecording: isRecording.value,
                uid
            }); 

            // Reset input.
            input.value = ''
        }
        else if (e.code === "CapsLock") {
            capsLock.value = false;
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

    // watch keyboard input & update inputItem state.
    watch(input, (input, prevInput) => {
        if (isTyping.value && input.length === 0) {
            retractInput();
        }

        // Do nothing if user is typing.
        if (prevInput !== "" || prevInput.length > 0) {
            return;
        }

        // Begin stream recording on space bar.
        if (input === " " && isRecording.value === false) {
            isTyping.value = false;
            isRecording.value = true;
            // tell main process to begin stream recording.
            post('update-recorder', {
                isRecording: isRecording.value,
                uid: null
            });
            return;
        }

        isTyping.value = true;
        expandInput()
    });

    return {
        isRecording,
        isTyping
    }

}
