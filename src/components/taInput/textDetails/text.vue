<template>

  <foreignObject 
    class="inputContainer" 
    :x="textXoffset" 
    :y="textYoffset" 
    width="55%" 
    height="50%"
  >
    <div xmlns="http://www.w3.org/1999/xhtml">
      <div class="inputBubble" v-show="input.length > 0">
        <p>{{ input }}</p>
      </div>
    </div>

  </foreignObject>

</template>

<script lang="ts">

import { defineComponent } from "vue";

export default defineComponent({

  name: "TextInput",
  props: {
    input: String,
    textXoffset: String,
    textYoffset: String,
  },
});

</script>

<style lang="scss" scoped>
.inputBubble {
  position: fixed;

  max-width: 180px;
  min-height: 32px;

  display: table;
  justify-items: center;

  border-radius: 10px;
  background-color: #B9B9B9;

  font-size: 14px;

  bottom: 20px;
  margin-left: 50%;

  p {
    max-width: 150px;
    overflow-wrap: break-word;
    padding: 7px 10px 5px 10px;
    margin: 0;
  }
}
</style>
