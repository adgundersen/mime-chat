import { inject, onMounted, ref } from "vue";
export default function useUIindexAnims() {
  const anime: any = inject("animejs");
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
    if (messenger) {
      winW = messenger.clientWidth;
    }
  });

  function getSVGElHeight(el: SVGGElement) {
    const cardHeight = el.getBBox().height;
    return cardHeight;
  }

  function calculateAllCardsHeight() {
    const cards = document.querySelectorAll(".test");
    if (cards.length) {
      renderList = cards;
      for (const card of cards) {
        const el = card as SVGGElement;
        const height = getSVGElHeight(el);
        totalHeight += height;
      }
      scrollAnim = totalHeight > 500 ? true : false;
    }
  }

  async function beforeEnter(el: SVGGElement) {
    modifier = el.className.baseVal.substring(0, 2);
    if (!scrollAnim) calculateAllCardsHeight();
  }

  function scrollOffset(l: NodeList, height: number) {
    for (const card of l) {
      const c = card.parentNode as HTMLElement;
      anime({
        targets: c,
        transform: `translate(0 ${height})`,
        easing: "easeInOutQuad",
        duration: 500,
      })
    }
  }

  function scrollAnimate(el: SVGGElement) {
    anime({
      targets: el,
      transform: `translate(${msgOffset.x} ${msgOffset.y})`,
      easing: "easeInOutQuad",
      duration: 500,
      begin: function() {
        scrollOffset(renderList, scroll);
      },
      complete: function() {
        anime({
          targets: el,
          transform: `translate(${msgOffset.x} ${msgOffset.y + 5})`,
          offset: 1000
        });
      }
    });
  }

  function stackAnimate(el: SVGGElement) {
    const translateUp = `translate(${msgOffset.x} ${msgOffset.y})`;
    const translateDown = `translate(${msgOffset.x} ${msgOffset.y + 5})`;
    anime({
      targets: el,
      transform: translateUp,
      easing: "easeInOutQuad",
      duration: 1000,
      complete: function() {
        anime({
          targets: el,
          transform: translateDown,
          easing: "easeInOutQuad",
          duration: 500,
          offset: 1000
        });
      }
    });
  }

  function addMessage(el: SVGGElement) {
    scrollAnim ? scrollAnimate(el) : stackAnimate(el)
  }

  function setXoffset(messageWidth: number) {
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

  function setYoffset(messageHeight: number) {
    if (prevCardH === 0) {
      msgOffset.y += messageHeight;
    } else {
      msgOffset.y += prevCardH + messageHeight / 2 + 17.5;
    }
    prevCardH = messageHeight;
  }

  function calculateMessageOffsets(msg: any) {
    const msgRect = msg.getBoundingClientRect();
    if (scrollAnim) {
      // update scroll
      scroll -= msgRect.height + msgRect.height / 2;
    }
    setXoffset(msgRect.width)
    setYoffset(msgRect.height)
  }


  async function enter(el: SVGGElement) {
    msg = await document.getElementById(el.id);
    calculateMessageOffsets(msg)
    addMessage(el);
  }

  return {
    beforeEnter,
    enter,
    msgOffset,
    addMessage
  };
}
