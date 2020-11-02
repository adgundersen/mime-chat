import { inject, onMounted } from "vue";
import AnimeFunc from "@/types/animejs/index";
import { MessageAnimeFunc } from '@/types/message/index';
export default function useUIindexAnims() {

  // imports animejs safely
  let anime: AnimeFunc;
  const animeInject: AnimeFunc | undefined = inject("animejs");
  if (animeInject) anime = animeInject;

  const msgOffset = {
    x: 0,
    y: 0
  };
  let winW: number;
  let modifier: string;
  let msg: HTMLElement | null;
  let prevCardH = 0;
  let messenger: HTMLElement | null;
  let renderList: NodeList;
  let scrollAnim = false;
  let scroll = 0;
  const messagePadding = 10;

  onMounted(() => {
    messenger = document.getElementById("messenger");
    if (messenger) winW = messenger.clientWidth;
  });

  function beforeEnter(el: SVGGElement): void {
    modifier = el.className.baseVal.substring(0, 2);
  }

  function scrollOffset(l: NodeList, height: number): void {
    for (const card of l) {
      const c = card.parentNode as HTMLElement;
      anime({
        targets: c,
        transform: `translate(0 ${height})`,
        easing: "easeInOutQuad",
        duration: 500,
      });
    }
  }

  function setRenderList(): void {
    const messages = document.querySelectorAll(".test");
    if (messages.length) renderList = messages;
  }

  const scrollAnimate: MessageAnimeFunc = (el, transform) => {
    setRenderList();
    anime({
      targets: el, transform: transform.initialTranslate,
      easing: "easeInOutQuad",
      duration: 500,
      begin: function() {
        scrollOffset(renderList, scroll);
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

  function addMessage(el: SVGGElement): void {
    const transform = {
      initialTranslate: `translate(${msgOffset.x} ${msgOffset.y})`,
      finalTranslate: `translate(${msgOffset.x} ${msgOffset.y + 5})`
    }
    scrollAnim ? scrollAnimate(el, transform) : stackAnimate(el, transform);
  }

  function setXoffset(messageWidth: number): void {
    const paddingLeft = 40;
    switch (modifier) {
      case "sf":
        msgOffset.x = winW - messageWidth;
        break;
      case "ai":
        msgOffset.x = (winW - messageWidth) / 2;
        break;
      default:
        msgOffset.x = paddingLeft;
    }
  }

  function setYoffset(messageHeight: number): void {
    if (prevCardH === 0) {
      msgOffset.y = 40;
    } else {
      msgOffset.y += prevCardH + messagePadding;
    }
    prevCardH = messageHeight;
    scrollAnim = msgOffset.y > 450 ? true : false;
  }

  function calculateMessageOffsets(msg: HTMLElement): void {
    const msgRect = msg.getBoundingClientRect();
    setXoffset(msgRect.width)
    setYoffset(msgRect.height)
  }

  function enter(el: SVGGElement): void {
    console.log(window.getComputedStyle(el).transform)
    msg = document.getElementById(el.id);
  }

  const afterEnter = (el: SVGGElement) => {
    if (msg) calculateMessageOffsets(msg);
    if (scrollAnim) {
      scroll -= el.getBBox().height + messagePadding;
    }
    addMessage(el);

  }

  return {
    beforeEnter,
    enter,
    msgOffset,
    addMessage,
    afterEnter
  };
}
