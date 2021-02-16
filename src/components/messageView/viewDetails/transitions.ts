/**
 * handles visualization of view messages through
 * vue transition callbacks and anime-js animations
 */

import { VueTransitionCallback } from '@/types/vue3/vueTransitionCallback/index';
import useMessageViewAnims from "./anime";
import useOffsetCalculator from './offsetCalculator';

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

    const animateMessage = (el: SVGGElement): void => {

        const elTransform = `translate(${messageOffset.x} ${messageOffset.y})`;
        const viewTransform = `translate(0 ${-vB})`;

        if (shift) {
            shiftAnimate(el, elTransform, messageView, viewTransform);
        } else {
            stackAnimate(el, elTransform)
        }

    }

    const beforeEnter: VueTransitionCallback = () => {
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

    const afterEnter: VueTransitionCallback = async (el) => {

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
    };
}
