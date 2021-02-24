import { computed, onMounted, ref } from "vue";

/**
 * single message svg item computed properties
 */
export default function useComputedBubble(m: string, id: string) {
    const x = ref(0)
    const paddingLeft = 30;

    let winW = 350;
    const messageWidth = ref(0);
    const messageMarginTop = 75;

    const textFill = computed(() => {
        switch (m) {
            case "sf":
                return "#fff";
            default:
                return "#000";
        }
    });

    const bubbleFill = computed(() => {
        switch (m) {
            case "sf":
                return "#61b4f4";
            default:
                return "#fff";
        }
    });

    const updatewinW = computed(() => {
        const parentView = document.getElementById('messageView');
        if (parentView) {
            winW = parentView.getBoundingClientRect().width;
        }
    })

    const setMessageWidthRef = async () => {
        const msg = await document.getElementById(id);
        if (msg) {
            messageWidth.value = msg.getBoundingClientRect().width;
        }
    }

    const selfMessageMarginRight = 2.5;
    const calculateXoffset = async () => {
        switch (m) {
            case "sf":
                x.value = winW - messageWidth.value - selfMessageMarginRight;
                break;
            default:
                x.value = paddingLeft;
            // to center a message
            // x = messageMargin + (winW -messageWidth) / 2;
        }
    }

    const startingOffset = computed(() => {
        const parentView = document.getElementById('messageView');
        if (parentView) {
            const rect = parentView.getBoundingClientRect();
            let Y = 600;
            if (rect.height > 500) {
                Y = rect.height + messageMarginTop;
            }
            return `translate(${x.value} ${Y})`;
        }
    });

    onMounted(async () => {
        await setMessageWidthRef();
        calculateXoffset();
    })

    return {
        textFill,
        bubbleFill,
        startingOffset
    };
}
