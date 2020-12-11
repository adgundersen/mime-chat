<template>
  <foreignObject  x="100" y="450" width="55%" height="50%">
    <div xmlns="http://www.w3.org/1999/xhtml">
      <div>
        <canvas width="640" height="100"></canvas>
      </div>
    </div>
  </foreignObject>
</template>

<script lang="ts">
import {defineComponent} from 'vue'
import useStreamRecorder from "@/composables/streamRecorder/useStreamRecorder";
export default defineComponent ({
  name: 'AudioInput',
  setup() {

  }
})
</script>