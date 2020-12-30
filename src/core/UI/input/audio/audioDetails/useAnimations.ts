import AnimeFunc from "@/types/animejs/index";
import {inject} from "vue";
import {Ref} from "@/types/vueRef/index";

export default function useAudioAnimations() {
  // imports animejs safely
  let anime: AnimeFunc;
  const animeInject: AnimeFunc | undefined = inject("animejs");
  if (animeInject) anime = animeInject;

  function animateSend(el: Element, trigger: Ref<boolean>) {  
    console.log(el);
    anime({
      targets: el,
      opacity: 0,
      translateY: -100,
      duration: 0,
      complete: function() {
        trigger.value = false;
      }
    })
  }

  return {
    animateSend
  }

}