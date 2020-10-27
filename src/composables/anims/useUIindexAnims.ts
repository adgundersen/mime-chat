import { inject, onMounted } from "vue";
export default function useUIindexAnims() {
  interface Done {}
  const anime: any = inject("animejs");
  const timeline = anime.timeline({ loop: true });
  const msgOffset = {
    x: 0,
    y: 0
  };
  let winW: number;
  let modifier: string;
  let msg: any;
  let cardsDiv: any;
  let prevCardH = 0;

  let messenger: any;
  onMounted(() => {
    messenger = document.getElementById("messenger");
    winW = messenger.clientWidth;
  });

  function getCardHeight(el: SVGSVGElement) {
    const cardHeight = el.getBBox().height;
    return cardHeight;
  }

  async function getAllCardsHeight() {
    let cards: [];
    cardsDiv = await document.getElementById("cardsDiv");
    cards = cardsDiv.querySelectorAll(".message");
    let totalHeight = 0;
    for (const card of cards) {
      let height = getCardHeight(card);
      totalHeight += height;
      if (totalHeight >= 500) {
        console.log("update scroll view");
      }
    }
  }

  async function beforeEnter(el: SVGGElement) {
    modifier = el.className.baseVal.substring(0, 2);
  }

  async function enter(el: SVGGElement, done: any) {
    getAllCardsHeight();
    const paddingLeft = 40;
    msg = await document.getElementById(el.id);
    const rect = msg.getBoundingClientRect();
    const msgW = rect.width;
    const msgH = rect.height;
    cardsDiv = await document.getElementById("cardsDiv");
    const cdBox = cardsDiv.getBBox();

    if (prevCardH === 0) {
      msgOffset.y += cdBox.height;
    } else if (prevCardH > msgH) {
      // cardsDiv is offset by 17.5
      msgOffset.y += prevCardH + msgH / 2 + 17.5;
    } else {
      msgOffset.y += cdBox.height - 20;
    }
    prevCardH = msgH;

    switch (modifier) {
      case "sf":
        msgOffset.x = winW - msgW;
        break;
      case "ai":
        msgOffset.x = (winW - msgW) / 2;
        break;
      default:
        msgOffset.x = paddingLeft;
    }

    const translateUp = `translate(${msgOffset.x} ${msgOffset.y})`;
    const translateDown = `translate(${msgOffset.x} ${msgOffset.y + 5})`;
    timeline
      .add({
        targets: el,
        transform: translateUp,
        easing: "easeInOutQuad",
        duration: 1000
      })
      .add({
        targets: el,
        transform: translateDown,
        easing: "easeInOutQuad",
        duration: 500,
        offset: 1000
      });
    done;
  }
  return {
    beforeEnter,
    enter,
    msgOffset
  };
}
