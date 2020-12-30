<template>
  <svg
    id="messenger"
    version="1.1"
    xmlns="http://www.w3.org/2000/svg"
    xmlns:xlink="http://www.w3.org/1999/xlink"
    @click="emittMessage"
  >
    <!-- <AI /> -->
    <MessageRenderer />
    <InputItem />
    <!-- <TitleBar /> -->
  </svg>
</template>

<script lang="ts">
import AI from "../AI/index.vue";
import MessageRenderer from "./UIDetails/messageRenderer.vue";
import InputItem from "@/components/input/inputItem.vue";
import TitleBar from "./UIDetails/titleBar.vue";
import Messages from "./UIDetails/messages";
import { Mitt } from "@/types/mitt/index";
import { defineComponent, ref, inject } from "vue";
export default defineComponent({
  name: "UI",
  components: {  MessageRenderer, InputItem },
  setup() {
    const messages = Messages;
    const count = ref(0);

    // imports mitt Emitter safely
    let emitter: Mitt;
    const emitterInject: Mitt | undefined = inject("mitt");
    if (emitterInject) emitter = emitterInject;

    function emittMessage() {
      if (count.value < messages.length) {
        emitter.emit("renderMessage", messages[count.value]);
        count.value++;
        return;
      }
    }

    window.ipcRenderer.on("render-message", (event, payload) => {
      console.log(payload.message)
      emitter.emit("renderMessage", payload.message);
    })

    return {
      emittMessage,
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
  // border-radius: 20px;
}
</style>
