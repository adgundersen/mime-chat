/*
 * text rendering logic used by inputController
*/

import { ref, computed, onMounted, onUnmounted } from 'vue';
import useTextInputAnims from "./textAnime";
import { Ref } from "@/types/vueRef/index";
import useMitt from "@/modules/mitt";

export default function useTextVisualizer(input: Ref<string>) {
    const inputHeight = ref(42);
    const inputWidth = ref(0);
    const { emitter } = useMitt();
    const { animateSend, verticalShiftInput, inputAppear } = useTextInputAnims();

    async function renderTextInput() {
        // first, get input dimensions
        const inputDivs = await document.getElementsByClassName("inputBubble");
        const height = inputDivs[0].getBoundingClientRect().height;
        inputWidth.value = inputDivs[0].getBoundingClientRect().width;
        // then, query for foreignObject div
        const foreignObjectDiv = document.getElementsByClassName(
            "inputContainer"
        );
        const foreignEl = foreignObjectDiv[0] as HTMLElement;
        if (height !== inputHeight.value) {
            inputHeight.value = height;
        }
        if (inputHeight.value === 0) {
            inputAppear(foreignEl)
        } else if (inputHeight.value > 36) {
            const yTrans = -inputHeight.value + 30;
            verticalShiftInput(foreignEl, yTrans);
        }
    }

    onMounted(() => {
        emitter.on("animate-send", () => {
            const inputEl = document.getElementsByClassName("inputContainer");
            const foreignEl = inputEl[0] as HTMLElement;
            animateSend(foreignEl, inputHeight.value, input);
        });
    });

    onUnmounted(() => {
        emitter.all.clear();
    });

    const textInputXoffset = computed(() => {
        return `calc(50% - ${inputWidth.value / 2})`;
    });

    const textInputYoffset = computed(() => {
        return `calc(97% - ${inputHeight.value})`;
    });

    return {
        textInputXoffset,
        textInputYoffset,
        renderTextInput
    }
}
