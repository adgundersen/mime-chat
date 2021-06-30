<template>
  <div :class="`bubble ${modifier}-bubble ${modifier}-${child}`">
    {{ content }}
  </div>
</template>

<script lang='ts'>

 import { defineComponent } from 'vue';

 export default defineComponent({
  name: "Bubble",

  props: ["modifier", "content", "child"],

 })

</script>

<style lang="scss" scoped>

.bubble {
  position: relative;
  max-width: 66vw;
  font-family: "SF Pro Text";
  font-size: 14px;
  padding: 10px;
  border-radius: 18px;
  margin-bottom: 4px;
}

.ai-bubble {
  background-color: #FFFFFF;
  margin-left: 15px;
}

.client-bubble {
  color: white;
  background-color: #58C4FD;
  margin-right: 15px;
}

.ai-first-child {
  border-bottom-left-radius: 9px;
}

.ai-middle-child {
  border-top-left-radius: 9px;
  border-bottom-left-radius: 9px;
}

.ai-last-child {
  border-top-left-radius: 9px;
}

.client-first-child {
  border-bottom-right-radius: 9px;
}

.client-middle-child {
  border-top-right-radius: 9px;
  border-bottom-right-radius: 9px;
}

.client-last-child {
  border-top-right-radius: 9px;
}

.ai-none-child, .client-none-child {
  border-top-right-radius: 9px;
}

</style>