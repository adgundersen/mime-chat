import { inject } from "vue";
import AnimeFunc from "@/types/animejs/index";
import { MessageAnimeFunc } from '@/types/message/index';
export default function useRendererAnims() {

    // imports animejs safely
    let anime: AnimeFunc;
    const animeInject: AnimeFunc | undefined = inject("animejs");
    if (animeInject) anime = animeInject;

    function scrollOffset(targetList: NodeList | undefined, height: number | undefined): void {
        if (targetList) {
            for (const message of targetList) {
                const m = message.parentNode as HTMLElement;
                anime({
                    targets: m,
                    transform: `translate(0 ${height})`,
                    easing: "easeInOutQuad",
                    duration: 500,
                });
            }
        }
    }

    const scrollAnimate: MessageAnimeFunc = (el, transform, scrollHeight, targetList) => {
        anime({
            targets: el, transform: transform.initialTranslate,
            easing: "easeInOutQuad",
            duration: 500,
            begin: function() {
                scrollOffset(targetList, scrollHeight);
            },
            complete: function() {
                anime({
                    targets: el,
                    transform: transform.finalTranslate,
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
        scrollAnimate,
        stackAnimate
    };
}
