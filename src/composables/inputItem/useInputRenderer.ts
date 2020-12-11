import {ref, computed, inject, watch, onUnmounted, onMounted} from "vue";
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
      reactiveWidth.value = 0;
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

  const emitter: any = inject("mitt");
  const {animateSend, verticalShiftInput, inputAppear} = useInputAnims();

  const inputHeight = ref(42);
  const inputWidth = ref(0);
  const renderInput = async() => {
      const inputDivs = await document.getElementsByClassName("inputBubble");
      const height = inputDivs[0].getBoundingClientRect().height;
      inputWidth.value = inputDivs[0].getBoundingClientRect().width;
      const foreignObjectDiv = document.getElementsByClassName(
        "inputContainer"
      );
      if (height !== inputHeight.value) {
        inputHeight.value = height;
      }
      const foreignEl = foreignObjectDiv[0] as HTMLElement;
      if (inputHeight.value === 0) {
        inputAppear(foreignEl)
      } else if (inputHeight.value > 36) {
        const yTrans = -inputHeight.value + 30;
        verticalShiftInput(foreignEl, yTrans);
      }
  }


  const reactiveWidth = ref(0);
  watch(input, async (input, prevInput) => {
    if (prevInput !== "" || prevInput.length > 0) {
      renderInput();
      return;
    }
    if (input === " ") {
      console.log("record");
      renderAudio.value = true;
      const canvas = await document.getElementsByClassName('audioCanvas'); 
      const test = canvas[0] as HTMLCanvasElement;
      handleStream(stream.stream, test, reactiveWidth);
      // window.postMessage(
      //   {
      //     myTypeField: "audio-stream",
      //     stream: true,
      //   },
      //   "*"
      // );
      //console.log("recorder is", streamRecorder.state);
    }           
    renderInput();
  });

  emitter.on("newSelfMessage", async (payload: any) => {
    const inputEl = document.getElementsByClassName("inputContainer");
    const foreignEl = inputEl[0] as HTMLElement;
    animateSend(foreignEl, inputHeight.value, input);
  });

  const inputXoffset = computed(() => {
    return `calc(50% - ${inputWidth.value / 2})`;
  });

  return {
    inputXoffset,
    input,
    renderAudio,
    reactiveWidth
  }

}