<template>
  <InputItem />
  <Settings />

  <!-- List of message bubbles. -->
  <div id="messenger">
    <MessageItem v-for="message in messages" :message="message[1]" :key="message[0]" />
  </div>

</template>

<script lang="ts">
import { defineComponent, reactive, ref, onMounted, onUnmounted } from "vue";
import { RenderMessage , Annotation } from "@/types/message/index";

import MessageItem from "@/components/messageItem.vue";
import InputItem from "@/components/inputItem/inputItem.vue";
import Settings from "@/components/settings.vue";

import useMitt from "@/modules/mitt";

export default defineComponent({
  name: "Messenger",

  components: {
    MessageItem,
    InputItem,
    Settings
  },

  setup() {
    const { emitter } = useMitt();

    // List of messages in the view.
    // Oldest message first.
    const messages = reactive(new Map());

    let m: RenderMessage | Annotation;

    const onRenderMessage = (event: any, payload: any) => { 

      // render message if there is content.
      if (payload.message.content) {
        m = payload.message as RenderMessage;

        messages.set(m.uid, m);

      } else {
        // must be an annotation, update messages.
        m = payload.message as Annotation;

        if (messages.has(m.uid)) {
          messages.get(m.uid).context = m.context;
          messages.get(m.uid).content.text = m.text;
        }

      }
    }

    onMounted(() => {
      emitter.on('self-message', (message) => messages.set(message.uid, message));
      // Listen for new messages to render.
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
