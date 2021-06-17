<template>
  <!-- Only render when profile has been set -->
  <main id="app" v-if="ready">

    <Header />

    <!-- Main Components -->
    <Messenger
      v-if="profile"
      :profile="profile"
      :messages="state.messages"
    />
    <Login v-else />

  </main>

  <!-- Show spash screen if ready is false -->
  <Splash v-else />

</template>

<script lang="ts">

import { defineComponent, onMounted, onUnmounted, Ref, ref } from "vue";
import { IpcRendererEvent } from "electron";

import Splash from "@/render/components/splash.vue";
import Messenger from "@/render/components/messenger.vue";
import Login from "@/render/components/login.vue";
import Header from "@/render/components/header.vue";
import useProfile from "@/render/composables/useProfile";

export default defineComponent({

  components: {
    Splash,
    Messenger,
    Login,
    Header
  },

  setup() {

    const ready = ref(false);

    const { setProfile, clearProfile, profile } = useProfile();

    onMounted(async () => {
      console.log("[APP]:mounted.");

      /* listen for auth related messages */
      window.ipcRenderer.on("set-profile", (_event: IpcRendererEvent, payload: any) => {
        payload.message ? setProfile(payload.message) : clearProfile();
        ready.value = true;
        console.log('progfile', profile.value)
      });

    });

    onUnmounted(() => {
      window.ipcRenderer.removeAllListeners("set-profile");
    });

    return {
        ready,
        profile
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
