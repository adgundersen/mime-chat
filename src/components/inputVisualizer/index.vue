<template>
  <audio-stream v-if="visualizeStream" :bubbleWidth="audioBubbleWidth" :paths="paths" />
  <text-input v-else :input="input" :textXoffset="textInputXoffset" />
</template>

<script lang="ts">
// input child components
import TextInput from "./visualizerDetails/text.vue";
import AudioStream from "./visualizerDetails/audio.vue";

import useInputVisualizer from "./visualizer";

import { defineComponent } from "vue";
export default defineComponent({
  name: "InputVisualizer",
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
    } = useInputVisualizer();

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
