<template>
  <foreignObject x="10" y="10" width="100%" height="100%">
    <div xmlns="http://www.w3.org/1999/xhtml">
      <div contenteditable
        v-if="input.length > 0"
      >
        {{ input }}
      </div>
    </div>
  </foreignObject>
</template>

<script lang="ts">
import useKeyDownHandler from "@/composables/keyDownHandler/useKeyDownHandler";
import { defineComponent, onUnmounted } from "vue";
export default defineComponent({
  name: "InputItem",
  setup() {
    const {keyDownHandler, input} = useKeyDownHandler();

    // add window event listener
    window.addEventListener("keydown", keyDownHandler);
    // remove Event Listener on component unMount
    onUnmounted(() => {
      window.removeEventListener("keydown", keyDownHandler);
    });

    return {
      input
    };
  }
})
</script>

<style lang="scss" scoped>
div[contenteditable] {
  width: auto;
  max-width: 200px;
  display: table;
  padding: 7px 15px 7px 15px;
  border: 0;
  border-radius: 25px;
  color: #fff;
  background-color: #61b4f4;
  font-size: 14;
  text-align: left;
}
</style>
