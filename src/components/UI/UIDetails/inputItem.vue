<template>
  <foreignObject class="inputContainer" :x="renderAudio? reactiveWidth: inputXoffset" y="450" width="55%" height="50%">
    <div xmlns="http://www.w3.org/1999/xhtml">
      <div class="inputBubble" contenteditable v-show="input.length > 0">
        <p v-if="!renderAudio">{{ input }}</p>
        <canvas v-else class="audioCanvas" height="20" width="10" ></canvas>
      </div>
    </div>
  </foreignObject>
</template>

<script lang="ts">
import useInputRenderer from "@/composables/inputItem/useInputRenderer";
import useStreamRecorder from "@/composables/streamRecorder/useStreamRecorder";
import { defineComponent, watch, onMounted, ref } from "vue";
export default defineComponent({
  name: "InputItem",
  setup() {
    const record = ref(false);
    const { inputXoffset, input, renderAudio, reactiveWidth } = useInputRenderer();
    const { initRecorder } = useStreamRecorder(record);

    onMounted(async () => {
      // step get streamRecorder reference
      const { streamRecorder } = await initRecorder();

    });

    return {
      input,
      inputXoffset,
      renderAudio,
      reactiveWidth
    };
  },
});
</script>

<style lang="scss" scoped>
div[contenteditable] {
  width: auto;
  max-width: 180px;
  height: auto;
  min-height: 36px;
  display: table;
  justify-items: center;
  border: 0;
  border-radius: 20px;
  color: #fff;
  background-color: #585858;
  font-size: 14;
  text-align: left;
  .audioCanvas {
    max-width: 190px
  }
  p {
    max-width: 150px;
    overflow-wrap: break-word;
    padding: 10px 15px 10px 15px;
    margin: 0;
  }
}
</style>
