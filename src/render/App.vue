<template>
  <!-- Only render when profile has been set -->
  <main id="app" v-if="authComplete">

    <Header />

    <Messenger
        v-if="profile"
    />

    <!-- Main Components
    -->
    <Login v-else />

  </main>

  <!-- Show spash screen if ready is false -->
  <Splash v-else />

</template>

<script lang="ts">

import { defineComponent, onMounted, onUnmounted } from "vue";
import { IpcRendererEvent } from "electron";

import Splash from "@/render/components/splash.vue";
import Messenger from "@/render/components/messenger.vue";
import Login from "@/render/components/login.vue";
import Header from "@/render/components/header.vue";

import { profile, authComplete } from "@/render/composables/useProfile";
import { postAppMount } from "@/render/ipc";

export default defineComponent({

  components: {
    Splash,
    Messenger,
    Login,
    Header
  },

  setup() {

    const onFocus = () => {
        console.log('window is focused');
    }

    const onBlur = () => {
        console.log('window is blurred');
    }

    onMounted(() => {
        // subscribe to visibility change events
        window.addEventListener('blur', onBlur);
        window.addEventListener('focus', onFocus);

        postAppMount()
    });

    onUnmounted(() => {
        window.removeEventListener("blur", onBlur);
        window.removeEventListener("focus", onFocus);
    });

    return {
        authComplete,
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
