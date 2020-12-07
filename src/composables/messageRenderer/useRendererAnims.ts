import { inject } from "vue";
import AnimeFunc from "@/types/animejs/index";
import { MessageAnimeFunc } from '@/types/message/index';
export default function useRendererAnims() {
    // imports animejs safely
    let anime: AnimeFunc;
    const animeInject: AnimeFunc | undefined = inject("animejs");
    if (animeInject) anime = animeInject;

    function shiftList({ targetList, sv }: { targetList: NodeList | undefined; sv: number | undefined }) {
        if (targetList) {
            for (const element of targetList) {
                const el = element.parentNode as HTMLElement;
                anime({
                    targets: el,
                    transform: `translate(0 ${sv})`,
                    easing: "easeInOutQuad",
                    duration: 500,
                });
            }
        }
    }

    const shiftAnimate: MessageAnimeFunc = (el, transform, shiftValue, targetList) => {
        anime({
            targets: el, 
            transform: transform.initialTranslate,
            easing: "easeInOutQuad",
            duration: 500,
            begin: function() {
                shiftList({
                    targetList,
                    sv: shiftValue
                });
            },
            complete: function() {
                anime({
                    targets: el,
                    transform: transform.finalTranslate,
                    easing: "easeInOutQuad",
                    duration: 500,
                    offset: 1000
                });
            }
        });
    }

    const stackAnimate: MessageAnimeFunc = (el, transform) => {
        anime({
            targets: el,
            transform: transform.initialTranslate,
            easing: "easeInOutQuad",
            duration: 1000,
            complete: function() {
                anime({
                    targets: el,
                    transform: transform.finalTranslate,
                    easing: "easeInOutQuad",
                    duration: 500,
                    offset: 1000
                });
            }
        });
    }

    return {
        shiftAnimate,
        stackAnimate
    };
}
