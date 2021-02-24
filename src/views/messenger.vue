<template>

    <TextAudioInput />

    <!-- List of text bubbles. -->
    <div id="messenger" v-for="message in messages">
      <!-- <TextBubble :message="message"/> -->
      <div>Hello</div>
    </div>

</template>

<script lang="ts">

import { defineComponent, reactive, onMounted } from "vue";

import TextAudioInput from "@/components/taInput/index.vue";
// import TextBubble from "@/components/messageView/textBubble.vue";
import { Message } from "@/types/message/index";

export default defineComponent({
  name: "Messenger",

  components: { 
    // TextBubble
    TextAudioInput 
  },

  setup() {

    // List of messages in the view.
    const messages: Message[] = reactive([])

    // Render a message.
    const render = (message: Message) => {
      messages.push(message)
    }

    onMounted(() => {

      // Listen for new messages to render.
      window.ipcRenderer.on("render-message", (event, payload) => {
        if (payload.message.content) render(payload.message);
      });

    })

    return {
      messages
    }

  }

});

</script>

<style lang="scss" scoped>

  #messenger {
    width: 100vw;
    height: 100vh;

    background-color: #EBEBEB;
  }

</style>
