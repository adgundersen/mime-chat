import { ref, onMounted } from "vue";
export default function useOffsetCalculator() {
    const xOffset = ref(0);
    const yOffset = ref(0);
    let messenger: HTMLElement | null;
    let winW: number;
    let previousMessageHeight = 0;
    const messagePadding = 10;

    onMounted(() => {
        messenger = document.getElementById("messenger");
        if (messenger) winW = messenger.clientWidth;
    })

    function setXoffset(messageWidth: number, modifier: string): void {
        const paddingLeft = 40;
        switch (modifier) {
            case "sf":
                xOffset.value = winW - messageWidth;
                break;
            case "ai":
                xOffset.value = (winW - messageWidth) / 2;
                break;
            default:
                xOffset.value = paddingLeft;
        }
    }

    function setYoffset(messageHeight: number): void {
        if (previousMessageHeight === 0) {
            yOffset.value = 40;
        } else {
            yOffset.value += previousMessageHeight + messagePadding;
        }
        previousMessageHeight = messageHeight;
    }

    const calculateMessageOffsets = (msg: HTMLElement, modifier: string) => {
        const msgRect = msg.getBoundingClientRect();
        setXoffset(msgRect.width, modifier)
        setYoffset(msgRect.height)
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
