import {ref, computed, inject, watch, onUnmounted} from "vue";
import useInputAnims from "./useInputAnims";
import useKeyDownHandler from "@/composables/keyDownHandler/useKeyDownHandler";
export default function useInputRenderer() {
  const { keyDownHandler, input } = useKeyDownHandler();

  // add window event listener
  window.addEventListener("keydown", keyDownHandler);
  // remove Event Listener on component unMount
  onUnmounted(() => {
    window.removeEventListener("keydown", keyDownHandler);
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

  watch(input, () => {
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
    input
  }

}