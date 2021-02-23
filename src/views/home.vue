<template>
  <svg
    id="messenger"
    version="1.1"
    xmlns="http://www.w3.org/2000/svg"
    xmlns:xlink="http://www.w3.org/1999/xlink"
    @click="emittMessage"
  >
    <MessageView />
    <TextAudioInput />
  </svg>
</template>

<script lang="ts">

// Home consists on MessageView and Text/Audio imput component.
import MessageView from "@/components/messageView/index.vue";
import TextAudioInput from "@/components/taInput/index.vue";

import { defineComponent } from "vue";

export default defineComponent({
  name: "Messenger",
  components: { MessageView, TextAudioInput },
});

</script>

<style lang="scss" scoped>

  #messenger {
    width: 100vw;
    height: 100vh;
    background-color: #EBEBEB;
  }

</style>
