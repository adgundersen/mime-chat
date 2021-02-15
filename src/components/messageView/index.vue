<template>
  <svg
    version="1.1"
    xmlns="http://www.w3.org/2000/svg"
    xmlns:xlink="http://www.w3.org/1999/xlink"
    :viewBox="scrollView"
  >
    <g id="messageView" transform="translate(0, 5)">
      <g
        v-for="(item, index) in renderArr"
        :key="index"
        class="messageList"
        transform="translate(0, 25)"
        preserverAspectRatio="none"
      >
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
  </svg>
</template>

<script lang="ts">
import useMessageView from "./viewDetails/visualizer";
import useScrollView from "@/modules/scrollView";
import TextBubble from "@/components/textBubble/index.vue";
import { Message } from "@/types/message/index";
import { defineComponent, reactive, onMounted, onUnmounted } from "vue";
import useMitt from "@/modules/mitt";
import { useIpc } from "@/modules/ipc";

export default defineComponent({
  name: "MessageView",
  components: { TextBubble },
  setup() {
    const renderArr: Message[] = reactive([]);
    const { emitter } = useMitt();
    const { data, invoke } = useIpc("message");

    onMounted(() => {
      window.ipcRenderer.on("render-message", (event, payload) => {
        const message = payload.message;
        if (message.content) renderArr.push(message);
      });

      emitter.on("animateSend", async (message) => {
        try {
            renderArr.push(message)
          // await invoke(message);
          //renderArr.push(data.value);
        } catch (e) {
          console.log("No response. Do not render.");
        }
      });
    });

    onUnmounted(() => {
      window.ipcRenderer.removeAllListeners("render-message");
      emitter.all.clear();
    });

    const { beforeEnter, enter, afterEnter } = useMessageView();
    const { scrollView } = useScrollView({
      targetId: "messageView",
    });

    return {
      renderArr,
      beforeEnter,
      enter,
      afterEnter,
      scrollView,
    };
  },
});
</script>

<style lang="scss" scoped>
svg {
  height: 1%;
  overflow: hidden;
}
#messageRenderer {
  margin: 0;
}
</style>
