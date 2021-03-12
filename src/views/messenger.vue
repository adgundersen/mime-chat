<template>
  <InputItem />
  <Settings />

  <!-- List of message bubbles. -->
  <div id="messenger">
    <MessageItem v-for="message in messages" :message="message[1]" :key="message[0]" />
  </div>

</template>

<script lang="ts">
import { defineComponent, ref, onMounted, onUnmounted } from "vue";
import MessageItem from "@/components/messageItem.vue";
import InputItem from "@/components/inputItem/inputItem.vue";
import Settings from "@/components/settings.vue";
import useMitt from "@/modules/mitt";
import { useRouter } from "vue-router";
import { useAuth } from "@/modules/auth";
import  { useIpc } from "@/modules/ipc";
import useMessages from '@/modules/messages';

export default defineComponent({
  name: "Messenger",
  components: {
    MessageItem,
    InputItem,
    Settings
  },
  setup() {

    const { post } = useIpc();
    const { logout } = useAuth();
    const router = useRouter();
    const { emitter } = useMitt();
    const { messages, addMessage, updateMessage } = useMessages();

    // controls settings rendering. 
    const toggleSettings = ref(false);

    // Listen for escape key to close settings.
    const onEscape = (e: KeyboardEvent) => {
      if(e.key === "Escape") {
        toggleSettings.value = false;
      }
      window.removeEventListener("keydown", onEscape);
    }

    // When user clicks settings button.
    const onSettings = () => {
      toggleSettings.value = true;
      window.addEventListener("keydown", onEscape);
    }

    // When user clicks logout button in settings.
    const onLogout = () => {
      logout();
      router.push({ name: "login" });
      post("logout", "");
    } 

    const onRenderMessage = (_event: any, payload: any) => { 

      // render message if there is content.
      if (payload.message.content) {
        addMessage(payload.message);
      } else {
        // must be an annotation, update message.
        updateMessage(payload.message);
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
