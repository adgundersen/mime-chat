import {ref, watch, onUnmounted, onMounted } from "vue";
import useKeyDownHandler from "@/composables/keyDownHandler/useKeyDownHandler";
import useMediaStream from "@/composables/mediaStream/useMediaStream";
import useStreamRecorder from "@/composables/streamRecorder/useStreamRecorder";
import useTextInput from '@/composables/inputItem/useTextInput';
/* 
* Renders input to the user
*/
export default function useInputRenderer() {
  // program ref varaiables
  const renderAudio = ref(false);
  const reactiveWidth = ref(10);
  const pathOffset = ref(10);
  const paths = ref([]);
  
  // get input feedback & handler function
  const { keyDownHandler, input } = useKeyDownHandler();
  // get text Offset and & textRender function
  const { textInputXoffset, renderTextInput } = useTextInput(input, renderAudio);

  // why do we have audio stuff here ?
  let stream: MediaStream;
  const {renderStream} = useStreamRecorder(renderAudio)
  onMounted(async () => {
    const streamRes = await useMediaStream()
    stream = streamRes.stream;
  })

  // stop stream recording on space keyup event
  function keyupHandler(e: any) {
    if (e.key === " " && renderAudio.value) {
      console.log("stop recording");
      renderAudio.value = false;
      input.value = "";
      reactiveWidth.value = 10;
      pathOffset.value = 10;
    }
  }

  // add window event listener
  window.addEventListener("keydown", keyDownHandler);
  window.addEventListener('keyup', keyupHandler);

  // remove Event Listeners on component unMount
  onUnmounted(() => {
    window.removeEventListener("keydown", keyDownHandler);
    window.removeEventListener("keyup", keyupHandler);
  });

  // determine whether to render text or audio based one the keyboard input
  watch(input, async (input, prevInput) => {
    if (prevInput !== "" || prevInput.length > 0) {
      if (!renderAudio.value) {
        renderTextInput();
      }
      return;
    }
    if (input === " " && renderAudio.value === false) {
      console.log("record");
      renderAudio.value = true;
      renderStream(stream, reactiveWidth, pathOffset, paths);
      return;
    }           
    renderTextInput();
  });

  return {
    input,
    renderAudio,
    reactiveWidth,
    textInputXoffset,
    paths
  }

}