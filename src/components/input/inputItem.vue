<template>
  <audio-input v-if="visualizeStream" :bubbleWidth="audioBubbleWidth" :paths="paths" />
  <text-input v-else :input="input" :textXoffset="textInputXoffset" />
</template>

<script lang="ts">
import { defineComponent } from "vue";
import TextInput from "./inputDetails/textInput.vue";
import AudioInput from "./inputDetails/audioInput.vue";
import useInputController from "@/core/UI/input/useInputController";
export default defineComponent({
  name: "InputItem",
  components: { TextInput, AudioInput },
  setup() {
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
