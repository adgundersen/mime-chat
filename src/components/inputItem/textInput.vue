<template>

  <div
    class="text-input"
    :class="`text-input-${updateSide}`"
  >
    <input id="textInput" type="text" />
  </div>

</template>

<script lang="ts">
import { defineComponent, ref, watch } from "vue";

export default defineComponent({
  name: "TextInput",

  data: {

    // Where is avatar?
    position: Number

  },

  setup(data) {

    const side = ref("")
    side.value = "left"
    
    // Watch the position of parent.
    // watch(data.position, (position, prevPosition) => {
    //   console.log("position moved")
    // })

    return {
      side
    }
  }
})
</script>

<style lang="scss" scoped>

.text-input {
  position: absolute;

  min-width: 150px;
  height: 36px;

  border-radius: 18px;

  outline: none;
  border: none;
  pointer-events: none;

  background-color: white;

  box-shadow: 0px 0px 10px 0px rgba(0,0,0,0.15);
}

// Activate if we need 
.text-input-left {

  left: -200px;
  background-color: red;

}
</style>