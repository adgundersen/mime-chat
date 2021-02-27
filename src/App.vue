<template>
  <div id="app">

    <button class="titlebar">

    </button>

        <!-- Menu -->
    <span class="menu">
      <button class="menuButton exitButton" @click.prevent="callNavbar('close')"></button>
      <button class="menuButton minimizeButton" @click.prevent="callNavbar('min')"></button>
    </span>

    <!-- Windows -->
    <router-view/>

  </div>
</template>

<script lang="ts">
import {defineComponent} from 'vue';
import { useIpc } from "@/modules/ipc";

export default defineComponent({

    setup() {

    const { invoke } = useIpc();

    const callNavbar = (action: string) => {
        switch(action) {
                case 'close':
                    invoke('nav-bar', 'close');
                    break;
                case 'min':
                    invoke('nav-bar', 'min');
                    break;
            }
        }

        return {
            callNavbar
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

    background-color: #EBEBEB;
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
