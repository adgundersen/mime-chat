<template>
  <InputItem />
  <Settings />

  <div id="recIcon" />

  <!-- List of message bubbles. -->
  <div id="messenger">
    <MessageItem v-for="message in messages" :message="message[1]" :key="message[0]" />
  </div>

</template>

<script lang="ts">
import { defineComponent, onMounted, onUnmounted } from "vue";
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

    // Listen for self-messages from inputItem.
    const { emitter } = useMitt();

    // Handle messages in view.
    const { 
      messages, 
      addMessage, 
      updateMessage,
      saveMessages
    } = useMessages();

    // Alter existing message.
    const onAnnotateMessage = (_event: any, payload: any) => {
      updateMessage(payload.message);
    }

    // Render new message.
    const onRenderMessage = (_event: any, payload: any) => { 
      addMessage(payload.message);
    }

    onMounted(() => {

      // Front end listener.
      emitter.on('self-message', (message) => addMessage(message));

      // Back end listener.
      window.ipcRenderer.on("render-message", onRenderMessage);
      window.ipcRenderer.on("annotate-message", onAnnotateMessage);

    });

    onUnmounted(() => {
      window.ipcRenderer.removeAllListeners("render-message");
      window.ipcRenderer.removeAllListeners("annotate-message");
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
