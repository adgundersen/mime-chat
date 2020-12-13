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
import {defineComponent} from 'vue'
import TextInput from './inputDetails/textInput.vue';
import AudioInput from './inputDetails/audioInput.vue';
import useInputRenderer from "@/composables/inputItem/useInputRenderer";
export default defineComponent({
  name: "InputItem",
  components: {TextInput, AudioInput},
  setup() {

    const { 
      input,
      renderAudio, 
      reactiveWidth, 
      textInputXoffset,
      paths } = useInputRenderer();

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