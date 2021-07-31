<template>

  <!-- Position fixed items -->
  <Settings />
  <ConnectionStatus />
  <div id="recIcon" />
  <InputItem />

  <!-- List of message bubbles. -->
  <div id="messenger">
    <Message
      v-for="message in messages"
      :modifier="message.modifier"
      :content="message.content"
      :context="message.context"
      :seen="message.seen"
      :uid="message.uid"
    />
  </div>

</template>

<script lang="ts">

import { defineComponent, onMounted, onUnmounted } from "vue";
import InputItem from "@/render/components/inputItem.vue";
import Settings from "@/render/components/settings.vue";
import Message from "@/render/components/message.vue";
import ConnectionStatus from "./connectionStatus.vue";

import { profile } from "@/render/shared/profile";
import { messages } from "@/render/shared/messages";
import useScroll from "@/render/composables/useScroll";
import { postMessage, postWindowFocus } from "@/render/ipc";

export default defineComponent({
  name: "Messenger",

  components: {
    ConnectionStatus,
    InputItem,
    Settings,
    Message,
  },

  setup() {

    const onFocus = () => {
        postWindowFocus({ isFocused: true });
        postMessage({
          intent: "focus",
          params: { "focus": true },
          epic: false,
          confidence: 1.0
        } as PlatformRequest);
    }

    const onBlur = () => {
        postWindowFocus({ isFocused: false });
        postMessage({
          intent: "focus",
          params: { "focus": false },
          epic: false,
          confidence: 1.0
        } as PlatformRequest);
    }

    onMounted(() => {

      useScroll("messenger");

      window.addEventListener('blur', onBlur);
      window.addEventListener('focus', onFocus);

    });

    onUnmounted(() => {

        window.removeEventListener("blur", onBlur);
        window.removeEventListener("focus", onFocus);

    });

    return {
      messages,
      profile
    };

  },

});
</script>

<style lang="scss" scoped>

#messenger {
  width: 100vw;
  height: 100vh;
  overflow: auto;
}

#messenger::-webkit-scrollbar {
  display: none;
}

#recIcon {
  position: fixed;
  right: 0;

  opacity: 0;
  transform: scale(0.0);

  margin-top: 24px;
  margin-right: 66px;


  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: #FF3B3B;

  z-index: 2;

}

</style>
