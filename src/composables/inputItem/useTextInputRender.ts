import {ref} from 'vue';
import useInputAnims from "./useInputAnims";
export default function useTextRenderInput() {

  const inputHeight = ref(42);
  const inputWidth = ref(0);

  const { verticalShiftInput, inputAppear } = useInputAnims();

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

  return {
    renderTextInput
  }
}