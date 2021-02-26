<template>

    <TextAudioInput />

    <!-- List of message bubbles. -->
    <div id="messenger">
      
      <MessageBubble id="message" v-for="(message, index) in messages"
        :message="message" 
        :anchor="getAnchor(index)"  
      />

    </div>

</template>

<script lang="ts">

import { defineComponent, computed, reactive, onMounted, ref } from "vue";

import TextAudioInput from "@/components/taInput/index.vue";
import MessageBubble from "@/components/messageView/message/message.vue";
import { Message } from "@/types/message/index";

export default defineComponent({
  name: "Messenger",

  components: {
    MessageBubble,
    TextAudioInput 
  },

  setup(props) {

    // List of messages in the view.
    // Oldest message first.
    const messages: Message[] = reactive([])

    // Render a message.
    const render = (message: Message) => {
      messages.push(message)
      console.log(`Pushing: ${message.modifier}: ${message.content}`)
    }

    // Get the "anchor" message for a given message.
    const getAnchor = (index: number) => {
      let anchor = "none";

      // If not the first message.
      if (index > 0) {
        anchor = messages[index - 1].id
      }

      return anchor
    }

    onMounted(() => {

      // Listen for new messages to render.
      window.ipcRenderer.on("render-message", (event, payload) => {
        if (payload.message.content) render(payload.message);
      });

    })

    return {
      messages,
      getAnchor
    }

  }

});

</script>

<style lang="scss" scoped>

  #messenger {
    width: 100vw;
    min-height: 100vh;

    overflow: scroll;

    background-color: #EBEBEB;
  }

  #message {
    position: absolute;
  }

</style>
