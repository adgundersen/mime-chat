<template>
  <div id="app" v-if="(windowReady && sessionReady)">

    <button class="titlebar" />

    <!-- Minimize and exit buttons. -->
    <span class="menu">
      <button 
        class="menuButton exitButton" 
        @click.prevent="callNavbar('close')" 
      />
      <button 
        class="menuButton minimizeButton" 
        @click.prevent="callNavbar('min')" 
      />
    </span>

    <!-- Main Pages -->
    <Messenger v-if="auth"/>
    <Login v-else />

  </div>

  <!-- Show spash screen if not ready -->
  <Splash v-else />
  
</template>

<script lang="ts">
import { defineComponent, onMounted, onUnmounted, ref } from "vue";
import { IpcRendererEvent } from "electron";
import { authRequest } from '@/modules/message'; 
import { useIpc } from "@/modules/ipc";

import Splash from "@/components/splash.vue";
import Messenger from "@/components/messenger.vue";
import Login from "@/components/login.vue";

export default defineComponent({
  components: { 
    Splash,
    Messenger,
    Login
  },

  setup() {
    const { post, invoke } = useIpc();

    const auth = ref(false);
    const windowReady = ref(false);
    const sessionReady = ref(false);

    // When connection is established, we send key over.
    const onOpen = (_event: IpcRendererEvent, payload: any) => {
      console.log(`Connected to Crimata.`)
      const key = window.localStorage.getItem("key");

      if (key) {
        console.log(`Sending key: ${key}`)
        post("client-message", authRequest(key, false, false))
      } 

      else {
        console.log("No key, session ready.")
        sessionReady.value = true
      }

    }

    // Update authenticate state on auth message from server.
    const onAuthResponse = (_event: IpcRendererEvent, payload: any) => {
      const key = payload.message.key
      const usr = payload.message.usr
      console.log(`Received auth response: ${usr}, ${key}`)

      if (key) {
        console.log(`Auth success, saving key: ${key}.`)
        window.localStorage.setItem("key", payload.message.key)
        auth.value = true;
      }

      else {
        console.log(`Auth failed, clearing local storage.`)
        window.localStorage.clear()
        auth.value = false;
      }

      console.log("Session is ready.")
      sessionReady.value = true

    }

    // Post navbar action to backend.
    const callNavbar = (action: string) => {
      invoke("nav-bar", action);
    }

    onMounted(() => {
      window.ipcRenderer.on("on-connect", onOpen)
      window.ipcRenderer.on("auth-response", onAuthResponse)
      window.ipcRenderer.on("window-ready", () => windowReady.value = true);
    });

    onUnmounted(() => {
      window.ipcRenderer.removeAllListeners("on-connect")
      window.ipcRenderer.removeAllListeners("window-ready")
      window.ipcRenderer.removeAllListeners("auth-response")
    })

    return {
        callNavbar,
        sessionReady,
        windowReady,
        auth
    }
  }
})

</script>

<style lang="scss">

html, body {
  margin: 0;
  padding: 0;
  // Background color set in window.ts
}

#app {
  font-family: "SF Pro Text";

  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;

  height: 100vh;
  width: 100vw;

  border-radius: 15px;
 }

.titlebar {
  position: fixed;

  width: 100vw;
  height: 54px;

  opacity: 0.75;

  background-color: #EBEBEB;

  -webkit-user-select: none;
  -webkit-app-region: drag;

  border: none;
  outline: none;

  z-index: 1;

}

.menu {
  position: fixed;
  margin-left: 20px;
  margin-top: 20px;

  z-index: 2;

}

.menuButton {
  border: none;
  outline:none;
  min-width: 14px;
  min-height: 14px;
  border-radius: 7px;
}

.exitButton {
  background-color: #FF6157;
}

.exitButton:active {
  background: #c14645;
}

.minimizeButton {
  background-color: #FFC12F;
  margin-left: 8px;
}

.minimizeButton:active {
  background-color: #c08e38;
}

</style>
