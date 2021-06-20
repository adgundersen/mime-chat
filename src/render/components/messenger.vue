<template>

  <!-- Position fixed items -->
  <InputItem :initials="profile.initials"/>
  <Settings />
  <div id="recIcon" />

  <!-- List of message bubbles. -->
  <div id="messenger">
    <Bubble
      v-for="message in messages"
      :text="message.content.text"
      :context="message.context"
      :key="message[0]"
    />
  </div>

</template>

<script lang="ts">

import { defineComponent, onMounted, onUnmounted } from "vue";
import InputItem from "@/render/components/inputItem.vue";
import Settings from "@/render/components/settings.vue";
import Bubble from "@/render/components/bubble.vue";

import { profile } from "@/render/composables/useProfile";
import { messages } from "@/render/composables/useMessages";

export default defineComponent({
  name: "Messenger",

  components: {
    InputItem,
    Settings,
    Bubble
  },

  setup() {
    return {
      messages,
      profile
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
