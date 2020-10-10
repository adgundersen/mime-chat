<template>
  <svg
    id="messenger"
    version="1.1"
    xmlns="http://www.w3.org/2000/svg"
    xmlns:xlink="http://www.w3.org/1999/xlink"
  >
    <defs>
      <linearGradient
        id="linear-gradient"
        x1="0.5"
        y1="-1.438"
        x2="0.5"
        y2="0.633"
        gradientUnits="objectBoundingBox"
      >
        <stop offset="0" stop-color="#fff33b" stop-opacity="0" />
        <stop offset="0.152" stop-color="#ffde46" stop-opacity="0.141" />
        <stop offset="0.467" stop-color="#ffa764" stop-opacity="0.435" />
        <stop offset="0.581" stop-color="#ff916f" stop-opacity="0.541" />
        <stop offset="1" stop-color="#ff5782" />
      </linearGradient>
      <linearGradient
        id="linear-gradient-2"
        x1="0.498"
        y1="0.728"
        x2="0.498"
        y2="-0.433"
        gradientUnits="objectBoundingBox"
      >
        <stop offset="0" stop-color="#f7cf83" />
        <stop offset="1" stop-color="#fff" />
      </linearGradient>
      <rect id="rect" width="29" height="29" rx="10" />
      <clipPath id="clip">
        <use xlink:href="#rect" />
      </clipPath>
    </defs>
    <g id="cardsDiv">
        <g
            v-for="(item, index) in renderArr"
            :key="index"
            id="cards"
            transform="translate(0, 0)"
        >
            <transition
                appear
                v-on:before-appear="beforeEnter"
                v-on:appear="enter"
                v-on:appear-cancelled="leave"
            >
                <MessageItem
                    :item="item"
                    :key="index"
                />
            </transition>
        </g>
    </g>
    <g id="titlebar" transform="translate(0, 0)">
      <g data-name="Group 73" transform="translate(20 20)">
        <ellipse
          id="Oval"
          cx="8.134"
          cy="8.134"
          rx="8.134"
          ry="8.134"
          transform="translate(0 0)"
          fill="url(#linear-gradient)"
        />
        <ellipse
          id="Oval-2"
          data-name="Oval"
          cx="8.134"
          cy="8.134"
          rx="8.134"
          ry="8.134"
          transform="translate(27 0)"
          fill="url(#linear-gradient-2)"
        />
      </g>
    </g>
  </svg>
</template>

<script lang="ts">
import { defineComponent, inject, onMounted, reactive } from "vue";
 import MessageItem from './UIDetails/messageItem.vue';
 import Messages from "./UIDetails/messages";
 export default defineComponent({
   name: 'UIindex',
   components: { MessageItem },
   setup() {

      interface ProtectedRef {
        readonly el: SVGElement | HTMLElement;
        reference: any;
        height: number | null;
      }
       const anime: object | any = inject('animejs');
       const timeline: typeof anime = anime.timeline({ loop: true });
       const renderArr: Message[] = reactive([])
       const messages = Messages;
       const msgOffset = {
           x: 0 ,
           y: 0
       }
       let messenger: any;
       let winW: number;
       let modifier: string;
       let msg: any;
       let cardsDiv: any;
       let prevCardH = 0;

       function renderMsg(i: number): void {
         setTimeout(() => {
           renderArr.push(messages[i]);
         }, 2000);
       }

       function runAnim(): void {
         for (let i = 0; i < messages.length; i++) {
             renderMsg(i);
         }
       }

       async function beforeEnter(el: any) {
           modifier = el.className.baseVal.substring(0, 2);
       }

       async function enter(el: any, done: any) {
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
           done();
       }

       function leave() {

       }

       onMounted(() => {
           messenger = document.getElementById('messenger');
           winW = messenger.clientWidth;
           runAnim();
       });
       return {
           // timeline,
           renderArr,
           msgOffset,
           beforeEnter,
           enter,
           leave
       }
   },
 });
</script>

<style lang="scss" scoped>
#messenger {
  width: 350px;
  height: 500px;
  background-color: #E6E6E6;
  box-shadow: 0px 3px 10px 0px rgba(0, 0, 0, 0.3);
  border-radius: 20px;
}
</style>
