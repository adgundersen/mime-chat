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
                  :v-if="item"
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
import { defineComponent, inject } from "vue";
import MessageItem from './UIDetails/messageItem.vue';
// @ts-ignore
import {Messages} from "./UIDetails/messages.js";
 export default defineComponent({
  name: 'UIindex',
  components: { MessageItem },
  setup() {
      const anime = inject('animejs');
      let timeline;
      console.log(Messages);
      const setTimeLine = () => {
          timeline = anime.timeline({ loop: true });
      }
      setTimeLine();
      return {
          timeline
      }
  },
  // data() {
     //   return {
     //     renderArr: [],
                                //     messages: [],
                                //     timeline: null,
                                //     msgOffset: {
     //       x: null,
     //       y: null
     //     },
                                //     prevCardH: 0
     //   };
     // },
                                // mounted() {
     //   this.setTimeLine();
     //   this.runAnim();
     // },
                                // methods: {
     //   setTimeLine() {
     //     this.timeline = this.anime.timeline({ loop: true });
     //   },
                                //   runAnim() {
     //     this.messages = Messages;
     //     for (let i = 0; i < this.messages.length; i++) {
     //       this.renderMsg(i);
     //     }
     //   },
                                //   renderMsg(i) {
     //     setTimeout(() => {
     //       this.renderArr.push(this.messages[i]);
     //     }, 2000);
     //   },
                                //   async beforeEnter(el) {},
                                //   async enter(el, done) {
     //     const winW = document.getElementById("messenger").clientWidth;
     //     const modifier = el.className.baseVal.substring(0, 2);
     //     const msg = await document.getElementById(el.id);
     //     const rect = msg.getBoundingClientRect();
     //     const msgW = rect.width;
     //     const msgH = rect.height;
     //     const paddingLeft = 40;
     //     const cardsDiv = await document.getElementById("cardsDiv");
     //     const cdBox = cardsDiv.getBBox();
     //
     //     if (this.prevCardH === 0) {
     //       this.msgOffset.y += cdBox.height;
     //     } else if (this.prevCardH > msgH) {
     //       // cardsDiv is offset by 17.5
     //       this.msgOffset.y += this.prevCardH + msgH / 2 + 17.5;
     //     } else {
     //       this.msgOffset.y += cdBox.height - 20;
     //     }
     //     this.prevCardH = msgH;
     //
     //     switch (modifier) {
     //       case "sf":
     //         this.msgOffset.x = winW - msgW;
     //         break;
     //       case "ai":
                                   //         this.msgOffset.x = (winW - msgW) / 2;
     //         break;
     //       default:
                                //         this.msgOffset.x = paddingLeft;
     //     }
     //
     //     const translateUp = `translate(${this.msgOffset.x} ${this.msgOffset.y})`;
     //     const translateDown = `translate(${this.msgOffset.x} ${this.msgOffset.y +
                                                                   //       5})`;
     //     this.timeline
     //       .add({
     //         targets: el,
     //         transform: translateUp,
     //         easing: "easeInOutQuad",
     //         duration: 1000
     //       })
     //       .add({
     //         targets: el,
     //         transform: translateDown,
     //         easing: "easeInOutQuad",
     //         duration: 500,
     //         offset: 1000
     //       });
     //     done();
     //   },
                                //   leave(el, done) {
     //     console.log("leaving");
     //   }
     // }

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
