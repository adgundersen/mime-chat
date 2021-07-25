// shared
import { ref } from "vue";
import anime from "animejs";

export const status = ref("");

export let hiddenState = true;

let animateLogo: anime.AnimeInstance;
let animateConnect: anime.AnimeInstance;

export function useAnim() {

    animateLogo = anime({
        targets: '#logo',
        translateX: [0, 15],
        duration: 500,
        autoplay: false,
        easing: 'easeInOutBack'
    });

    animateConnect = anime({
        targets: '#connect',
        translateX: [0, -15],
        opacity: [0, 1],
        duration: 500,
        autoplay: false,
        easing: 'easeInOutBack'
    });

}

export function show() {
    if (animateLogo && animateConnect) {
        animateLogo.direction = "normal";
        animateConnect.direction = "normal";
        animateLogo.play();
        animateConnect.play();
        hiddenState = false;
    }
}

export function hide() {
    if (animateLogo && animateConnect) {
        animateLogo.direction = "reverse";
        animateConnect.direction = "reverse";
        animateLogo.play();
        animateConnect.play();
        hiddenState = true;
    }
}

export const setConnectionStatus: IpcListenerCallback<string> = (payload) => {
    status.value = payload;
};

export default {
    hiddenState,
    useAnim,
    status,
    show,
    hide
};


