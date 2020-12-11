<template>
  <foreignObject class="inputContainer" :x="inputXoffset" y="450" width="55%" height="50%">
    <div xmlns="http://www.w3.org/1999/xhtml">
      <div class="inputBubble" contenteditable v-show="input.length > 0">
        <p>{{ input }}</p>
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
    const { inputXoffset, input } = useInputRenderer();
    const { initRecorder } = useStreamRecorder(record);

    onMounted(async () => {
      // step get streamRecorder reference
      const { streamRecorder } = await initRecorder();

      // add event listener for space keyup
      window.addEventListener("keyup", (e) => {
        if (e.key === " " && streamRecorder.state === "recording") {
          console.log("stop recording");
          record.value = false;
          streamRecorder.stop();

          // window.postMessage(
          //   {
          //     myTypeField: "audio-stream",
          //     stream: false,
          //   },
          //   "*"
          // );
          console.log("recorder is", streamRecorder.state);
          input.value = "";
        }
      });

      // begin recording on space
      watch(input, (input, prevInput) => {
        if (prevInput !== "" || prevInput.length > 0) {
          return;
        }
        if (input === " ") {
          console.log("record");
          record.value = true;

          // window.postMessage(
          //   {
          //     myTypeField: "audio-stream",
          //     stream: true,
          //   },
          //   "*"
          // );
          streamRecorder.start();
          console.log("recorder is", streamRecorder.state);
        }
      });
    });

    return {
      input,
      inputXoffset,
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
  p {
    max-width: 150px;
    overflow-wrap: break-word;
    padding: 10px 15px 10px 15px;
    margin: 0;
  }
}
</style>
