<template>
  <svg
    version="1.1"
    xmlns="http://www.w3.org/2000/svg"
    xmlns:xlink="http://www.w3.org/1999/xlink"
    :viewBox="scrollView"
  >
    <g id="messageVisualizer" transform="translate(0, 5)">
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
          <MessageItem :item="item" :key="index" />
        </transition>
      </g>
    </g>
  </svg>
</template>

<script lang="ts">
import useMessageVisualizer from "./viewDetails/visualizer";
import useScrollView from "@/modules/scrollView";
import MessageItem from "../messageBubble/index.vue";
import { Message } from "@/types/message/index";
import {onMounted, defineComponent, reactive, inject, ref, watch, onUnmounted } from "vue";
import useMitt from '@/modules/mitt';
import { useIpc } from '@/modules/ipc';

export default defineComponent({
  name: "MessageVisualizer",
  components: { MessageItem },
  setup() {
    const renderArr: Message[] = reactive([]);
    const { emitter } = useMitt();
    const { data, invoke } = useIpc('async-message')
    const rendering = ref(false)

    onMounted(() => {

        emitter.on("renderMessage", (payload: Message | undefined) => {
          console.log('render ai message', payload)
          if (payload) renderArr.push(payload);
        });

        emitter.on("animateSend", async (message) => {
            console.log('caught message to send', message);
            rendering.value = true;
            try {
                await invoke(message);
                renderArr.push(data.value);
            } catch(e) {
                console.log('No response. Do not render.')
            }
            rendering.value = true;
        })

    })

    onUnmounted(() => {
        emitter.all.clear();
    })

    const { beforeEnter, enter, afterEnter } = useMessageVisualizer();
    const { scrollView } = useScrollView({
      targetId: "messageVisualizer",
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
