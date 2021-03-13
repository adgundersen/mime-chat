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

    let prevRef: string; // ref to previous message
    let activeGroup = false; // if active group exists.

    // When backend has new message.
    const onRenderMessage = (_event: any, payload: any) => { 
      let message = payload.message; // cleaner

      // Check type and handle accordingly.
      if (message.content) {
        addMessage(message);
      } else {
        message = updateMessage(message);
      }

      // Check for grouping.
      if (prevRef) {
        const prev = messages.value.get(prevRef)
        const current = messages.value.get(message.uid)

        console.log(`${message.modifier}, ${prev.modifier}`)
        console.log(`${message.context}, ${prev.context}`)
        
        // If last two messages go together...group accordingly.
        if (current.time < prev.time + 20000 && current.modifier === prev.modifier && current.context === prev.context) {

          if (activeGroup) {
            prev.isChild = "middle"
          } else {
            prev.isChild = "first"
          }

          // Current always last child.
          current.isChild = "last"
          activeGroup = true
        }

        // Else...reset activeGroup.
        else {
          activeGroup = false
        }

      }

      // Set previous message for next time.
      prevRef = message.uid

    }

    onMounted(() => {

      // Front end listener.
      emitter.on('self-message', (message) => addMessage(message));

      // Back end listener.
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
