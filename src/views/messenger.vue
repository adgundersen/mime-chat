<template>

    <TextAudioInput />

    <!-- List of message bubbles. -->
    <div id="messenger">
      
      <!-- message box (view width) -->
      <div 
        class="message" 
        :id="`${message.modifier}Message`"
        v-for="message in messages"
      >

        <!-- Includes bubble and context. -->
        <div class="messageBox" :id="`${message.modifier}MessageBox`">

          <!-- message bubble -->
          <div 
            class="bubble"
            :id="`${message.modifier}Bubble`"
          >
            {{ message.content }}
          </div>

          <!-- message context -->
          <div class="context">
            {{ message.context }}
          </div>

        </div>

      </div>

    </div>

</template>

<script lang="ts">

import { defineComponent, computed, reactive, onMounted, ref } from "vue";

import TextAudioInput from "@/components/taInput/index.vue";
import { Message } from "@/types/message/index";

export default defineComponent({
  name: "Messenger",

  components: {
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

    onMounted(() => {

      // Listen for new messages to render.
      window.ipcRenderer.on("render-message", (event, payload) => {
        if (payload.message.content) render(payload.message);
      });

    })

    return {
      messages,
    }

  }

});

</script>

<style lang="scss" scoped>

  #messenger {
    position: fixed;

    width: 100vw;
    min-height: 100vh;

    overflow-y: scroll;

    background-color: #EBEBEB;

    top: 0;
    bottom: 0;

    z-index: -1px;
  }

  .message {
    width: 100vw;

    display: flex;
    flex-direction: column;

    padding-top: 9px;
    padding-bottom: 9px;

  }

  .message:first-child {
    margin-top: 55px;
  }

  .message:last-child {
    margin-bottom: 18px;
  }

  #aiMessage {
    align-items: flex-start;
  }

  #sfMessage {
    align-items: flex-end;
  }

  #aiMessageBox {
    margin-left: 20px;
  }

  #sfMessageBox {
    margin-right: 20px;
  }

  .bubble {
    max-width: 66vw;

    display: flex;
    flex-direction: column;    

    font-family: "SF Pro Text";
    font-size: 14px;

    padding: 10px;

    border-radius: 10px;
  }

  #aiBubble {
    background-color: white;
  }

  #sfBubble {
    background-color: #58c4fd;
    color: white;
  }

  .context {
    font-family: "SF Compact Display";
    font-size: 12px;
    font-weight: bold;
    margin-left: 7px;
    margin-top: 5px;
  }



</style>
