/**
 * Do stuff before, on, and after message enters the view.
 * Rendering Process consists of the execution of the above
 * mentioned callbacks followed by the shift or stack animation.
 * The animation called depends on the height of the message view
 * relative to the window height. Additionally, the animation will
 * always be called on the after enter callback, after all the neccesary
 * calculations have been completed. While all of this is hapenning,
 * the rendering state is updated throughout the process.
 */

import { VueTransitionCallback } from '@/types/vue3/vueTransitionCallback/index';
import useMessageViewAnims from "./anime";
import useOffsetCalculator from './offsetCalculator';
import { ref } from 'vue';

const wH = 500; // window Height
const vP = 10;  // view padding
const mP = 15;  // message padding
let mH: number; // message Height
let vH: number; // view Height
let vB: number; // view Bottom Bound
let message: HTMLElement | null;
let messageOffset = { x: 0, y: 0 };
let shift = false;
let beforeEnterVH: number;
let messageView: SVGGElement;

export default function useTransitions() {
    const { calculateMessageOffsets } = useOffsetCalculator();
    const { shiftAnimate, stackAnimate } = useMessageViewAnims();
    const rendering = ref(false);

    const animateMessage = async (el: SVGGElement) => {

        // Where the message gets translated to.
        const elTransform = `translate(${messageOffset.x} ${messageOffset.y})`;

        const viewTransform = `translate(0 ${-vB})`;

        // Shift of view height > window height.
        if (shift) {
            await shiftAnimate(el, elTransform, messageView, viewTransform);
        } else {
            await stackAnimate(el, elTransform)
        }
        rendering.value = false;
    }

    // const beforeEnter: VueTransitionCallback = () => {
    //     const parentView = document.getElementById('messagesView');

    //     if (parentView) {
    //         const dimensions = parentView.getBoundingClientRect();

    //     }
    // }



    // Get height of messageView.
    const beforeEnter: VueTransitionCallback = () => {
        rendering.value = true;
        // query DOM for messageView element
        const messageViewQuery = document.querySelectorAll("#messageView");
        messageView = messageViewQuery[0] as SVGGElement;
        if (messageViewQuery) {
            beforeEnterVH = messageView.getBBox().height;
        }
    }

    const enter: VueTransitionCallback = (el) => {
        // query DOM for latest message
        if (el) {
            message = document.getElementById(el.id);
        }
    }

    const afterEnter: VueTransitionCallback = (el) => {

        if (message) messageOffset = calculateMessageOffsets(message);

        if (el) {
            // calculate message & view heights, as well as view bottom bound
            mH = el.getBoundingClientRect().height;
            vH = mH + beforeEnterVH + mP;
            vB = Math.abs(vH - wH) + vP;

            shift = vH > wH ? true : false;
            animateMessage(el);
        }
    }

    return {
        beforeEnter,
        enter,
        afterEnter,
        rendering
    };
}
