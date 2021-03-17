import { onMounted } from "vue";
import useMitt from "@/modules/mitt";
import { useIpc } from '@/modules/ipc';
import keyboardNameMap from "../keyBoardMaps/keyboardNameMap";
import { renderMessage } from '@/modules/message';






export default function useAudioInputController () {

    // For sending messages.
    const { post } = useIpc();
    const { emitter } = useMitt();

    // Keepp track of when we are recording.
    let recording = false;

    // Utility function to render message.
    const render = (text: string, audio: boolean | string, context: string, modifier: string): string => {
        const m = renderMessage({ text, audio, context, modifier });
        emitter.emit("self-message", m);
        return m.uid;
    }

    //---Callbacks-----------------------------------------------

    const onKeyDown = (e: KeyboardEvent) => {
        const cmd = keyboardNameMap[e.keyCode];

        // Start recording on space bar.
        if (cmd == "SPACE" && !recording) {

            post('update-recorder', {
                isRecording: true,
                uid: null
            });

            recording = true;

        }

    }

    const onKeyUp = (e: KeyboardEvent) => {
        const cmd = keyboardNameMap[e.keyCode];

        // Stop recording on space up.
        if (cmd == "SPACE" && recording) {

            // Render audio immediately.
            const uid = render("", "", "", "sf");

            post('update-recorder', {
                isRecording: false,
                uid: uid
            });

            recording = false;

        }

    }

    //-----------------------------------------------------------

    onMounted(() => {
        window.addEventListener("keydown", onKeyDown);
        window.addEventListener("keyup", onKeyUp);
    })

    return {
        recording
    }

}
