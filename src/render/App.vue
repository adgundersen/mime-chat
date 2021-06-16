<template>
  <!-- Only render when profile has been set -->
  <main id="app" v-if="typeof profile !== 'undefined'">

    <Header />

    <!-- Main Components -->
    <Messenger
      v-if="state.profile"
      :profile="state.profile"
      :messages="state.messages"
    />
    <Login v-else />

  </main>

  <!-- Show spash screen if ready is false -->
  <Splash v-else />

</template>

<script lang="ts">

import { defineComponent, onMounted, onUnmounted, Ref, ref } from "vue";
import { invokeProfile } from "@/render/ipc";

import Splash from "@/render/components/splash.vue";
import Messenger from "@/render/components/messenger.vue";
import Login from "@/render/components/login.vue";
import Header from "@/render/components/header.vue";

export default defineComponent({

  components: {
    Splash,
    Messenger,
    Login,
    Header
  },

  setup() {

    const crimataId = ref(false);

    onMounted(async () => {
      console.log("[APP]:mounted.");

      /* listen for auth related messages */
      window.addEventListener("update-auth", (event: any) => {
        // state.value = event.data;
      });

    });

    onUnmounted(() => {
      window.ipcRenderer.removeAllListeners("update-state");
    });

    return {
        crimataId
    }
  }
})

</script>

<style lang="scss">

html, body {
  margin: 0;
  padding: 0;
}

#app {
  font-family: "SF Pro Text";

  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;

  height: 100vh;
  width: 100vw;

  border-radius: 15px;
 }

</style>
