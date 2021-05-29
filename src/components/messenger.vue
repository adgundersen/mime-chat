<template>
  <InputItem :initials="profile.initials"/>
  <Settings />

  <div id="recIcon" />

  <!-- List of message bubbles. -->
  <div id="messenger">
    <Message 
      v-for="message in messages" 
      :message="message[1]" 
      :key="message[0]"
    />
  </div>

</template>

<script lang="ts">
import { defineComponent, onMounted, onUnmounted } from "vue";
import Message from "@/components/message.vue";
import InputItem from "@/components/inputitem/inputitem.vue";
import Settings from "@/components/settings.vue";
import useMitt from "@/modules/mitt";
import useMessages from "@/modules/messages";

export default defineComponent({
  name: "Messenger",

  props: ["profile", "newMessages"],

  components: {
    Message,
    InputItem,
    Settings
  },

  setup(props) {

    // Listen for self-messages from inputItem.
    const { emitter } = useMitt();

    // Handle messages in view.
    const { messages, prepMessageView, updateMessageView } = useMessages();

    onMounted(() => {
      const crimataId = props.profile.crimataId;
      console.log(`MSGR:Initializing messenger for ${crimataId}.`)

      // Load the message history.
      if (crimataId === window.localStorage.getItem("last_usr")) {
        prepMessageView(props.newMessages)
      } else {
        messages.value.clear()
      }

      // New content listeners.
      emitter.on('self-message', (message) => updateMessageView(message));
      window.ipcRenderer.on("render-message", (_e: any, payload: any) => {
        updateMessageView(payload.message)
      });

      // Save the usr for next time.
      window.localStorage.setItem("last_usr", crimataId)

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
