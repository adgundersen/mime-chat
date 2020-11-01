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
  let totalHeight = 0;
  let messenger: HTMLElement | null;
  let renderList: NodeList;
  let scrollAnim = false;
  let scroll = 0;

  onMounted(() => {
    messenger = document.getElementById("messenger");
    if (messenger) winW = messenger.clientWidth;
  });

  function calculateAllMessageHeight(): void {
    const messages = document.querySelectorAll(".test");
    if (messages.length) {
      renderList = messages;
      for (const message of messages) {
        const el = message as SVGGElement;
        totalHeight += el.getBBox().height;
      }
      scrollAnim = totalHeight > 500 ? true : false;
    }
  }

  function beforeEnter(el: SVGGElement): void {
    modifier = el.className.baseVal.substring(0, 2);
    if (!scrollAnim) calculateAllMessageHeight();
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

  const scrollAnimate: MessageAnimeFunc = (el, transform) => {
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
    scrollAnim ? scrollAnimate(el, transform) : stackAnimate(el, transform)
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
      msgOffset.y += messageHeight;
    } else {
      msgOffset.y += prevCardH + messageHeight / 2 + 17.5;
    }
    prevCardH = messageHeight;
  }

  function calculateMessageOffsets(msg: HTMLElement): void {
    const msgRect = msg.getBoundingClientRect();
    if (scrollAnim) {
      // update scroll
      scroll -= msgRect.height + msgRect.height / 2;
    }
    setXoffset(msgRect.width)
    setYoffset(msgRect.height)
  }

  async function enter(el: SVGGElement): Promise<void> {
    msg = await document.getElementById(el.id);
    if (msg) calculateMessageOffsets(msg);
    addMessage(el);
  }

  return {
    beforeEnter,
    enter,
    msgOffset,
    addMessage
  };
}
