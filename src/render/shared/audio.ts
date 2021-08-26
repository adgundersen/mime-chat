// shared
import { ref } from "vue";

export const recording = ref();

export const setRecording: IpcListenerCallback<boolean> = (payload) => {
    console.log("Recording");
    // recording.value = payload;
}

export default {
    recording
}