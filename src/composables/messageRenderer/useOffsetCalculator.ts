import { ref } from "vue";
export default function useOffsetCalculator() {
    const xOffset = ref(0);
    const yOffset = ref(0);
    const firstChildMarginTop = 40;
    let previousMessageHeight = 0;
    const messagePadding = 10;

    function setXoffset(message: HTMLElement): void {
        const computedQuery = window.getComputedStyle(message)
        const matrix = new WebKitCSSMatrix(computedQuery.webkitTransform);
        xOffset.value = matrix.m41;
    }

    function setYoffset(messageHeight: number): void {
        if (previousMessageHeight === 0) {
            yOffset.value = firstChildMarginTop;
        } else {
            yOffset.value += previousMessageHeight + messagePadding;
        }
        previousMessageHeight = messageHeight;
    }

    const calculateMessageOffsets = (msg: HTMLElement) => {
        const msgRect = msg.getBoundingClientRect();
        setXoffset(msg);
        setYoffset(msgRect.height);
        const offsets = {
            x: xOffset.value as number,
            y: yOffset.value as number
        };
        return offsets;
    }

    return {
        calculateMessageOffsets,
    }
}
