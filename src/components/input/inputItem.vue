<template>
  <audio-input 
    v-if="renderAudio" 
    :bubbleWidth="reactiveWidth" 
    :paths="paths"
  />
  <text-input 
    v-else 
    :input="input" 
    :textXoffset="textInputXoffset"  
  />
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import TextInput from './inputDetails/textInput.vue';
import AudioInput from './inputDetails/audioInput.vue';
import useInputController from "@/core/UI/input/useInputController";
export default defineComponent({
  name: "InputItem",
  components: {TextInput, AudioInput},
  setup() {

    const { 
      input,
      renderAudio, 
      reactiveWidth, 
      textInputXoffset,
      paths } = useInputController();

    return {
      input,
      textInputXoffset,
      renderAudio,
      reactiveWidth,
      paths
    }
  }
})
</script>