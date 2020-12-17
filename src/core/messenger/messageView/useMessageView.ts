import useMessageViewAnims from "./viewDetails/useAnimations";
import useOffsetCalculator from './viewDetails/useOffsetCalculator';
import { VueTransitionCallback } from '@/types/vue3/vueTransitionCallback/index';


/**
 * messageView component logic
 * handles visualization of exisiting user messages
 * as well as incoming messages
 */
export default function useMessageView(): {
    beforeEnter: VueTransitionCallback;
    enter: VueTransitionCallback;
    afterEnter: VueTransitionCallback;
} {
    // uses offsetCalculator logic and renderer animations
    const { calculateMessageOffsets } = useOffsetCalculator();
    const { shiftAnimate, stackAnimate } = useMessageViewAnims();

    const messagePadding = 15;
    let messageList: NodeList;
    let message: HTMLElement | null;
    let messageOffset = { x: 0, y: 0 };
    let shift = false;
    let shiftOffset = 0;


    // animates message item to 'enter' renderView
    const animateMessage = (el: SVGGElement) => {

        const transform = {
            initialTranslate: `translate(${messageOffset.x} ${messageOffset.y})`,
            finalTranslate: `translate(${messageOffset.x} ${messageOffset.y})`
        }
        shift ? shiftAnimate(el, transform, shiftOffset, messageList) : stackAnimate(el, transform);
    }

    // callback called before message enter
    const beforeEnter: VueTransitionCallback = () => {
        const queryResult = document.querySelectorAll(".messageList");
        if (queryResult.length) messageList = queryResult;
    }

    // callback called on message enter
    const enter: VueTransitionCallback = (el) => {
        // query DOM for latest message as soon as it enters
        if (el) {
            message = document.getElementById(el.id);
        }
    }

    // callback called after message enter
    const afterEnter: VueTransitionCallback = (el) => {
        // get message positioning & shift state before animating
        if (message) {
            messageOffset = calculateMessageOffsets(message);
            console.log(messageOffset.y)
            shift = messageOffset.y > 400 ? true : false;
        }
        if (el) {
            if (shift) {

                console.log(messageOffset.y)
                if (messageOffset.y < 445) {
                    shiftOffset -= 15;
                } else {
                    shiftOffset -= el.getBBox().height + messagePadding;
                }
            }
            animateMessage(el);
        }
    }

    return {
        beforeEnter,
        enter,
        afterEnter
    };
}
