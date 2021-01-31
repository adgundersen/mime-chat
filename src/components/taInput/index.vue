<template>
  <audio-stream v-if="visualizeStream" :bubbleWidth="audioBubbleWidth" :paths="paths" />
  <text-input v-else :input="input" :textXoffset="textInputXoffset" />
</template>

<script lang="ts">
// input child components
import TextInput from "./textDetails/text.vue";
import AudioStream from "./audioDetails/audio.vue";

import useInputController from "./inputController";

import { defineComponent } from "vue";
export default defineComponent({
  name: "TextAudioInput",
  components: { TextInput, AudioStream },
  setup() {
    // get text input

    // get audio stream

    // use Input Handler

    const {
      input,
      visualizeStream,
      textInputXoffset,
      audioBubbleWidth,
      paths,
    } = useInputController();

    return {
      input,
      textInputXoffset,
      visualizeStream,
      audioBubbleWidth,
      paths,
    };
  },
});
</script>
