<template>
  <InputItem />
  <Settings />

  <!-- List of message bubbles. -->
  <div id="messenger">
    <MessageItem v-for="message in messages" :message="message[1]" :key="message[0]" />
  </div>

</template>

<script lang="ts">
import { defineComponent, onMounted, onUnmounted } from "vue";
import { RenderMessage } from "@/types/message/index";
import MessageItem from "@/components/messageItem.vue";
import InputItem from "@/components/inputItem/inputItem.vue";
import Settings from "@/components/settings.vue";
import useMitt from "@/modules/mitt";
import useMessages from '@/modules/messages';

export default defineComponent({
  name: "Messenger",
  components: {
    MessageItem,
    InputItem,
    Settings
  },
  setup() {

    const { emitter } = useMitt();
    const { messages, addMessage, updateMessage } = useMessages();

    // Reference to previous message for grouping purposes.
    let prevMessage: RenderMessage;

    const onRenderMessage = (_event: any, payload: any) => { 
      const message = payload.message; // cleaner

      // render message if there is content.
      if (message.content) {
        addMessage(message);
      } 

      // must be an annotation, update message.
      else {
        updateMessage(message);
      }

      // Also want to check if message should be grouped.
      // Message context and modifier needs to be same as previous message while also having close times (20s).
      if (message.time < prevMessage.time + 20000 && message.context == prevMessage.context && message.modifier == prevMessage.modifier) {

        prevMessage.isChild = true;
      }

    }

    onMounted(() => {
      // Listen for new messages to render.
      emitter.on('self-message', (message) => addMessage(message));
      window.ipcRenderer.on("render-message", onRenderMessage);
    });

    onUnmounted(() => {
      window.ipcRenderer.removeAllListeners("render-message");
      emitter.all.clear();
    });

    return {
      messages
    };
  },
});
</script>

<style lang="scss" scoped>
#messenger {
  position: fixed;

  width: 100vw;

  overflow-y: scroll;

  bottom: 0;

  overflow-y: scroll;

  bottom: 0;
}

#messenger::-webkit-scrollbar {
  display: none;
}
</style>
