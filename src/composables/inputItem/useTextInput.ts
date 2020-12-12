import {ref, computed, watch, inject} from 'vue';
import useInputAnims from "./useInputAnims";
import useInputRenderer from './useInputRenderer';
export default function useTextInput() {

  const {input, renderAudio} = useInputRenderer();

  const emitter: any = inject("mitt");
  const {animateSend, verticalShiftInput, inputAppear} = useInputAnims();

  const inputHeight = ref(42);
  const inputWidth = ref(0);
  const renderTextInput = async() => {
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

  watch(input, async (input, prevInput) => {
    if (!renderAudio.value) {
      renderTextInput();
    }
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
    input,
    inputXoffset,
  }
}