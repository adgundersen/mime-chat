<template>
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
</template>

<script lang="ts">
import useMessageRenderer from "@/composables/messageRenderer/useMessageRenderer";
import { defineComponent, reactive, ref, inject } from "vue";
import MessageItem from "./messageItem.vue";
import { Message } from "@/types/message/index";
import { Mitt } from "@/types/mitt/index";
export default defineComponent({
  name: "MessageRenderer",
  components: { MessageItem },
  setup() {
    const renderArr: Message[] = reactive([]);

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
    };
  },
});
</script>
