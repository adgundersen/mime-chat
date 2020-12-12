<template>
  <audio-input v-if="renderAudio" />
  <text-input v-else />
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
    const { renderAudio } = useInputRenderer();

    return {
      renderAudio
    }
  }
})
</script>