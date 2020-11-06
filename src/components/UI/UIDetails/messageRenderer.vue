<template>
  <g id="cardsDiv">
    <g
      v-for="(item, index) in renderArr"
      :key="index"
      :id="index"
      class="test"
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
</template>

<script lang="ts">
import useMessageRenderer from "@/composables/messageRenderer/useMessageRenderer";
import { defineComponent, reactive, ref, inject } from "vue";
import MessageItem from "./messageItem.vue";
import Messages from "./messages";
import { Message } from "@/types/message/index";
export default defineComponent({
  name: "MessageRenderer",
  components: { MessageItem },
  setup() {
    const emitter: any = inject("mitt");
    const renderArr: Message[] = reactive([]);
    const messages = Messages;
    const count = ref(0);

    const { beforeEnter, enter, afterEnter } = useMessageRenderer();

    emitter.on("renderMessage", (payload: any) => {
      renderArr.push(payload);
    });
    function renderMessage() {
      if (count.value < messages.length) {
        renderArr.push(messages[count.value]);
        count.value++;
        return;
      }
    }

    return {
      renderMessage,
      renderArr,
      beforeEnter,
      enter,
      afterEnter,
    };
  },
});
</script>
