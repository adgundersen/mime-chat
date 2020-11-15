<template>
  <svg
    version="1.1"
    xmlns="http://www.w3.org/2000/svg"
    xmlns:xlink="http://www.w3.org/1999/xlink"
    :viewBox="testBox"
  >
    <g id="messageRenderer">
      <g
        v-for="(item, index) in renderArr"
        :key="index"
        :id="index"
        class="messageList"
        transform="translate(0, 0)"
      >
        <transition
          appear
          v-on:before-appear="beforeEnter"
          v-on:appear="enter"
          v-on:after-enter="afterEnter"
        >
          <MessageItem :item="item" :key="index" />
        </transition>
      </g>
    </g>
  </svg>
</template>

<script lang="ts">
import useMessageRenderer from "@/composables/messageRenderer/useMessageRenderer";
import {
  defineComponent,
  reactive,
  ref,
  inject,
  computed,
  onMounted,
  render,
} from "vue";
import MessageItem from "./messageItem.vue";
import { Message } from "@/types/message/index";
import { Mitt } from "@/types/mitt/index";
export default defineComponent({
  name: "MessageRenderer",
  components: { MessageItem },
  setup() {
    const renderArr: Message[] = reactive([]);
    const scroll = ref(0);
    let renderer: any;
    const rendererHeight = ref(0);
    let topBound: number;

    const clampedScroll = computed(() => {
      const test = rendererHeight.value;
      if (test === 0) { return 0; }
      topBound = -test + 440;
      return Math.max(topBound, Math.min(scroll.value, 0)) as number;
    })

    const testBox = computed(() => {
      if (clampedScroll.value === 0) {
        scroll.value = 0;
      } else if (clampedScroll.value === topBound) {
        scroll.value = topBound;
      }
      return `0 ${clampedScroll.value} 350 500`;
    });

    onMounted(() => {
      renderer = document.getElementById("messageRenderer");
    });

    window.addEventListener(
      "wheel",
      (e) => {
        if (renderer) {
          // get renderer height
          rendererHeight.value = renderer.getBoundingClientRect().height;
          // only scroll if renderer height is greater than main window
          if (rendererHeight.value > 500) {
            scroll.value += e.deltaY * 0.25;
          }
        }
      },
      { passive: true }
    );

    // imports mitt Emitter safely
    let emitter: Mitt;
    const emitterInject: Mitt | undefined = inject("mitt");
    if (emitterInject) {
      emitter = emitterInject;
      emitter.on("renderMessage", (payload: Message | undefined) => {
        if (payload) renderArr.push(payload);
      });
    }

    const { beforeEnter, enter, afterEnter } = useMessageRenderer();

    return {
      renderArr,
      beforeEnter,
      enter,
      afterEnter,
      testBox,
    };
  },
});
</script>
