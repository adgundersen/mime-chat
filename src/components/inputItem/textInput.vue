<template>

  <div
    class="text-input"
  >
    <input id="textInput" type="text" />
  </div>

</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "TextInput",

  props: {

    // Where is avatar?
    left: Boolean

  },

  setup(props) {

    return {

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