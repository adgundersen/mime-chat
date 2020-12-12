import {ref, computed, inject, watch, onUnmounted, onMounted, render} from "vue";
import useInputAnims from "./useInputAnims";
import useKeyDownHandler from "@/composables/keyDownHandler/useKeyDownHandler";
import useMediaStream from "@/composables/mediaStream/useMediaStream";
import useStreamRecorder from "@/composables/streamRecorder/useStreamRecorder";
export default function useInputRenderer() {
  const { keyDownHandler, input } = useKeyDownHandler();
  let stream: any;
  const renderAudio = ref(false);
  const {handleStream} = useStreamRecorder(renderAudio)

  onMounted(async () => {
    stream = await useMediaStream()
  })

  function keyupHandler(e: any) {
    if (e.key === " " && renderAudio.value) {
      console.log("stop recording");
      renderAudio.value = false;

      // window.postMessage(
      //   {
      //     myTypeField: "audio-stream",
      //     stream: false,
      //   },
      //   "*"
      // );
      input.value = "";
      reactiveWidth.value = 35;
    }
  }

  // add window event listener
  window.addEventListener("keydown", keyDownHandler);
  window.addEventListener('keyup', keyupHandler);

  // remove Event Listener on component unMount
  onUnmounted(() => {
    window.removeEventListener("keydown", keyDownHandler);
    window.removeEventListener("keyup", keyupHandler);
  });

  watch(input, async (input, prevInput) => {
    console.log(input)
    if (prevInput === '' && input === ' ') {
      // begin recording
      console.log('record')
    }
    // if (prevInput !== "" || prevInput.length > 0) {
    //   if (!renderAudio.value) {
    //     // renderInput();
    //   }
    //   return;
    // }
    // if (input === " " && renderAudio.value === false) {
    //   console.log("record");
    //   renderAudio.value = true;
    //   // handleStream(stream.stream, reactiveWidth);
    //   return;
    //   // window.postMessage(
    //   //   {
    //   //     myTypeField: "audio-stream",
    //   //     stream: true,
    //   //   },
    //   //   "*"
    //   // );
    // }           
    // renderInput();
  });

  const reactiveWidth = ref(35);
  watch(reactiveWidth, (w) => {
    console.log(w)
  })

  return {
    input,
    renderAudio,
    reactiveWidth
  }

}