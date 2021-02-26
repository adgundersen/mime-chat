import { computed, onMounted, ref } from "vue";

/**
 * single message svg item computed properties
 */
export default function useComputedBubble(m: string, id: string) {
    const yMargin = 0;
    const messageMargin = 20;
    const messageWidth = ref(0);


    // const textFill = computed(() => {
    //     switch (m) {
    //         case "sf":
    //             return "#fff";
    //         default:
    //             return "#000";
    //     }
    // });

    // const bubbleFill = computed(() => {
    //     switch (m) {
    //         case "sf":
    //             return "#61b4f4";
    //         default:
    //             return "#fff";
    //     }
    // });

    // const setMessageWidthRef = () => {
    //     const msg = document.getElementById(id);

    //     if (msg) {
    //         messageWidth.value = msg.getBoundingClientRect().width;
    //     }

    // }

    const calculateXoffset = (w: number) => {
        let offset = messageMargin;

        // If self message, render on righthand side.
        if (m == "sf") {
            offset = w - messageMargin - 232

        // Else, render on left.
        }

        console.log(`${m} : ${offset}`);
        return offset
    }

    const calculateYoffset = (h: number) => {

        // Bubble will render a little bit below the screen.
        return h + yMargin
    }

    // Where the textBubble is going to initially render.
    const startingOffset = computed(() => {

        // Get current dimensions of the messenger.
        const parentView = document.getElementById('messagesView');

        if (parentView) {
            const dimensions = parentView.getBoundingClientRect();

            const X = calculateXoffset(dimensions.width);
            const Y = calculateYoffset(dimensions.height);

            return `translate(${X} ${Y})`;
        }

    });

    return {
        startingOffset
    };
}
