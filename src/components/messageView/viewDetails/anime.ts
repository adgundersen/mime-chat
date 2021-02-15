import { inject } from "vue";
import AnimeFunc from "@/types/animejs/index";
import { MessageAnimeFunc } from '@/types/message/index';

/**
 * anime js animations used by message renderer
 */
export default function useMessageViewAnims() {
    // imports animejs safely
    let anime: AnimeFunc;
    const animeInject: AnimeFunc | undefined = inject("animejs");
    if (animeInject) anime = animeInject;

    // adds new message at the bottom of the list and shifts existing message list
    const shiftAnimate = (el: Element, transform: string, view: SVGGElement, viewTransform: string) => {
        anime({
            targets: el,
            transform: transform,
            easing: "easeInOutQuad",
            duration: 800,
            begin: function() {
                shiftView(view, viewTransform);
            },
        });
    }

    // stacks message from top to bottom
    const stackAnimate = (el: Element, transform: string) => {
        anime({
            targets: el,
            transform: transform,
            easing: "easeInOutQuad",
            duration: 1000,
        });
    }

    // update message View bottom bound
    const shiftView = (el: SVGGElement, transform: string) => {
        anime({
            targets: el,
            transform: transform,
            easing: "easeInOutQuad",
            duration: 500,
        });
    }

    return {
        shiftAnimate,
        stackAnimate,
    };
}
