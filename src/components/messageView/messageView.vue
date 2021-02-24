<!-- components/messageView/messageView.vue -->

<template>

  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="500" 
    height="500" 
    viewBox="0 0 500 500"
  >

    <g id="messengerGroup">

      <!-- Messages view bounding box -->
      <rect id="messagesView" data-name="Rectangle 1496" width="500" height="500" rx="15" fill="#ff8e8e"/>

      <!-- List of messages -->
      <g id="messages" v-for="(item, index) in renderArr" :key="index">

        <transition
          appear
          v-on:before-appear="get"
          v-on:appear="enter"
          v-on:after-enter="afterEnter"
        >
          <TextBubble :item="item" :key="index" />
        </transition>

      </g>

    </g>

  </svg>

<!--   <svg
    version="1.1"
    xmlns="http://www.w3.org/2000/svg"
    xmlns:xlink="http://www.w3.org/1999/xlink"
  >
    <g id="messagesView">
      <g v-for="(item, index) in renderArr" :key="index" preserverAspectRatio="none">
        <transition
          appear
          v-on:before-appear="beforeEnter"
          v-on:appear="enter"
          v-on:after-enter="afterEnter"
        >
          <TextBubble :item="item" :key="index" />
        </transition>
      </g>
    </g>
  </svg> -->
</template>

<script lang="ts">
import TextBubble from "@/components/textBubble/index.vue";
import { Message } from "@/types/message/index";
import { Queue } from "@/modules/queue";
import useTransitions from "./viewDetails/transitions";
import useScrollView from "@/modules/scrollView";
import { defineComponent, reactive, onMounted, onUnmounted, watch } from "vue";

export default defineComponent({
  name: "MessageView",
  components: { TextBubble },

  setup() {
    const renderArr: Message[] = reactive([]);
    const renderQ = new Queue();

    // Each method will be called on their respective lifecycle event.
    const { beforeEnter, enter, afterEnter, rendering } = useTransitions();
    // const { scrollView } = useScrollView({
    //   targetId: "messageView",
    // });

    const render = (m: Message) => {
      if (rendering.value) {
        renderQ.enqueue(m);
      } else {
        renderArr.push(m);
      }
    };

    watch(rendering, (rendering, _prevRendering) => {
      if (!rendering) {
        const m = renderQ.dequeue() as Message | null;
        if (m) renderArr.push(m);
      }
    });

    onMounted(() => {
      window.ipcRenderer.on("render-message", (event, payload) => {
        const m = payload.message;
        if (m.content) render(m);
      });

    });

    onUnmounted(() => {
      window.ipcRenderer.removeAllListeners("render-message");
    });

    return {
      renderArr,
      beforeEnter,
      enter,
      afterEnter,
    };
  },
});
</script>

<style lang="scss" scoped>
#messageView {
  width: 1000px;
  height: 100vh;
  color: red;
}
</style>
