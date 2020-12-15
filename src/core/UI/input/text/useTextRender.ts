import {ref, computed, inject} from 'vue';
import useTextInputAnims from "./textDetails/useAnimations";
import { Ref } from "@/types/vueRef/index";
/*
 * text rendering logic used by inputController
*/
export default function useTextRender(input: Ref<string>) {

  const emitter: any = inject("mitt");
  const {animateSend, verticalShiftInput, inputAppear} = useTextInputAnims();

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

  emitter.on("newSelfMessage", async (payload: any) => {
    const inputEl = document.getElementsByClassName("inputContainer");
    const foreignEl = inputEl[0] as HTMLElement;
    animateSend(foreignEl, inputHeight.value, input);
  });

  const textInputXoffset = computed(() => {
    return `calc(50% - ${inputWidth.value / 2})`;
  });

  return {
    textInputXoffset,
    renderTextInput
  }
}