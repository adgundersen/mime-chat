<template>
  <div id="app" v-if="ready">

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
import { useIpc } from "@/modules/ipc";
import Splash from "@/components/splash.vue"

export default defineComponent({
  components: { Splash },

  setup() {

    const ready = ref(false);

    // Whether user is logged in.
    let auth = ref(false);

    // Attempt token login
    const key = window.localStorage.getItem(AUTH_KEY);
    
    if (key) {
      post("client-message", key)
    }

    // onAuthResponse
    const onAuthResponse = (_event: IpcMainEvent, payload: Auth) => {
      if (payload.token) {
        auth.value = true;
      }
    }

    // Post navbar action to backend.
    const callNavbar = (action: string) => {
      post('nav-bar', action);
    }


    onMounted(() => {
        window.ipcRenderer.on("auth-response", onAuthResponse)


        window.ipcRenderer.on("window-ready", () => ready.value = true);
    });

    onUnmounted(() => {
        window.ipcRenderer.removeAllListeners("window-ready")
        window.ipcRenderer.removeAllListeners("auth-response")
    })

    return {
        callNavbar,
        ready,
        auth,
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
