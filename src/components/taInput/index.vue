<template>

  <!-- render audio or text input-->
  <AudioStream 
    v-if="visualizeStream" 
    :bubbleWidth="audioBubbleWidth" 
    :paths="paths" 
  />

<!--   <TextInput 
    v-else 
    :input="input"
  />
 -->
</template>

<script lang="ts">

// import child components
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
      audioBubbleWidth,
      paths,
    } = useInputController();

    return {
      input,

      visualizeStream,
      audioBubbleWidth,
      paths,
    };
  },
});
</script>
