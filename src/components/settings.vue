<template>

  <!-- Settings icon. -->
  <button
    class="settingsIcon"
    v-if="toggleSettings == false"
    @click="onActive"
  >
    <div class="settingsButtonDot"></div>
    <div class="settingsButtonDot"></div>
    <div class="settingsButtonDot"></div>
  </button>

  <!-- Settings div. -->
  <div id="settings" v-show="toggleSettings">
  </div>

    <button
      v-if="toggleSettings"
      class="settingsOption"
      @click="onLogout"
    >
      Logout
    </button>

</template>

<script lang="ts">

  import { defineComponent, ref } from "vue";
  import  { useIpc } from "@/modules/ipc";
  import { logoutRequest } from '@/modules/message';
  import { useProfile } from "@/modules/auth"
  import { invokeLogout } from "@/ipcRend/account";

  export default defineComponent({
    name: "Settings",

    setup() {
      const toggleSettings = ref(false);

      const { post, invoke } = useIpc();

      const { clearProfile } = useProfile();

      // Listen for escape key to close settings.
      const onEscape = (e: any) => {
        if(e.key === "Escape") {
          toggleSettings.value = false;
        }
        window.removeEventListener("keydown", onEscape);
      }

      // When settings is showing.
      const onActive = () => {
        toggleSettings.value = true;
        window.addEventListener("keydown", onEscape);
      }

      // We ask server to log us out.
      const onLogout = async () => {

        console.log("Submitting logout request.");

        try {
            clearProfile();
            await invokeLogout();
        } catch(e) {
            console.log('error')
        }

      }

      return {
        onActive,
        toggleSettings,
        onLogout
      }
    }
  })

</script>

<style lang="scss" scoped>

#settings {
  position: fixed;

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  width: 100vw;
  height: 100vh;

  background-color: #EBEBEB;

  opacity: 0.75;

  z-index: 4;

  animation-name: appear;
  animation-duration: 0.5s;
}

@keyframes appear {
  from {
    opacity: 0
  }
  to {
    opacity: 0.75
  }
}

.settingsIcon {
  position: fixed;
  right: 0;

  border: none;
  outline: none;

  display: flex;
  flex-direction: row;

  padding: 5px;
  margin-right: 20px;
  margin-top: 19px;

  z-index: 2;
  background-color: Transparent;
}

.settingsIcon:hover {
  cursor: pointer;
}

.settingsButtonDot {
  width: 5px;
  height: 5px;

  margin: 2px;
  border-radius: 2.5px;
  background-color: #9B9B9B;

}

.settingsOption {
  font-family: "SF Compact Display";
  background-color: #B7B7B7;
  padding: 10px 30px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: bold;
  border: none;
  outline: none;
  text-decoration: none;
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  z-index: 5;
}

.settingsOption:hover {
  cursor: pointer;
}

</style>

