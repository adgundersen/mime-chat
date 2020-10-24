<template>
  <div class="inputContainer">
    <input
      v-model="input"
      type="text"
    >
  </div>
</template>

<script>
import { defineComponent, ref, onUnmounted, inject } from "vue";
export default defineComponent({
  name: "InputItem",
  setup() {
    const input = ref("");
    const emitter = inject('mitt')

    // submits newSelfMessage event
    function handleEnterKey() {
        // does nothing if input value is empty
        if (input.value === "") {
            return;
        }

        const message = {
            content: input.value,
            signature: 'EnriqueH',
            outgoing: true,
            modifier: "sf",
            imgURL: '/test/path',
            id: null
        };
        // fire event with message payload
        emitter.emit('newSelfMessage', message);
    }

    function handleInput(e) {
      const inputCode = e.keyCode;
      const cmd = String.fromCharCode(inputCode).toLowerCase();
        switch(inputCode) {
          case 13:
            handleEnterKey();
            break;
          case 8:
            input.value = input.value.slice(0, -1);
            break;
          default:
            input.value += cmd;
        }
    }

    window.addEventListener("keydown", handleInput);

    onUnmounted(() => {
      window.removeEventListener("keydown", handleInput);
    });

    return {
      input
    };
  }
})
</script>

<style lang="scss" scoped>
 .inputContainer {

    
 }
</style>
