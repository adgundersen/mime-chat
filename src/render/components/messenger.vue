<template>

  <!-- Position fixed items -->
  <InputItem :initials="profile.initials"/>
  <Settings />
  <div id="recIcon" />

  <!-- List of message bubbles. -->
  <div id="messenger">
    <Bubble
      v-for="message in messages"
      :text="message.text"
      :context="message.context"
      :child
      :key="message[0]"
    />
  </div>

</template>

<script lang="ts">

import { defineComponent, onMounted, onUnmounted } from "vue";
import Message from "@/render/components/message.vue";
import InputItem from "@/render/components/inputItem.vue";
import Settings from "@/render/components/settings.vue";
import useMessages from "@/render/composables/messages";

export default defineComponent({
  name: "Messenger",

  props: ["profile", "messages"],

  components: {
    Message,
    InputItem,
    Settings
  },

  setup(props) {

    // Handle messages in view.
    const { messages, updateMessageView } = useMessages();

    onMounted(() => {

      /* seed messages */
      window.ipcRenderer.on("init-messages", (e_: any, payload: any) => {
        seedMessages(payload.messages);
      });

      /* add a new message */
      window.ipcRenderer.on("add-message", (_e: any, payload: any) => {
        addMessage(payload.message);
      });

      /* update an existing message */
      window.ipcRenderer.on("update-message", (_e: any, payload: any) => {
        updateMessage(payload.message);
      });

    });

    onUnmounted(() => {
      window.ipcRenderer.removeAllListeners("new-message");
    });

    return {
      messages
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
