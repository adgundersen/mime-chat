<template>
  <svg
    id="messenger"
    version="1.1"
    xmlns="http://www.w3.org/2000/svg"
    xmlns:xlink="http://www.w3.org/1999/xlink"
    @click="renderMessage"
  >
    <AI />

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

    <InputItem />
    <TitleBar />
  </svg>
</template>

<script lang="ts">
import { defineComponent, ref, reactive } from "vue";
import MessageItem from "./UIDetails/messageItem.vue";
import AI from "../AI/index.vue";
import InputItem from "./UIDetails/inputItem.vue";
import TitleBar from "./UIDetails/titleBar.vue";
import Messages from "./UIDetails/messages";
import useUIindexAnims from "@/composables/anims/useUIindexAnims";
export default defineComponent({
  name: "UIindex",
  components: { AI, MessageItem, InputItem, TitleBar },
  setup() {
    const renderArr: Message[] = reactive([]);
    const messages = Messages;
    const count = ref(0);

    const { beforeEnter, enter, afterEnter } = useUIindexAnims();

    const renderMessage = () => {
      if (count.value < messages.length) {
        renderArr.push(messages[count.value]);
        count.value++;
        return;
      }
    };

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

<style lang="scss" scoped>
#messenger {
  width: 350px;
  height: 500px;
  background-color: #e6e6e6;
  box-shadow: 0px 3px 10px 0px rgba(0, 0, 0, 0.3);
  border-radius: 20px;
}
</style>
