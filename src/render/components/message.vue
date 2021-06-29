<template>
  <div :id="uid" :class="`${modifier}-message`">

    <Bubble
      v-for="(val, index) in content"
      :modifier="modifier"
      :content="val"
      :child="calcChild(index, content.length)"
    />

    <Context
      :modifier="modifier"
      :context="context" 
      :uid="uid"
    />

  </div>
</template>

<script lang='ts'>

 import { defineComponent } from 'vue';
 import Bubble from "@/render/components/bubble.vue";
 import Context from "@/render/components/context.vue";
 import { calcChild } from "@/render/components/controllers/helpers";

 export default defineComponent({
  name: "Message",

  props: ["modifier", "content", "context", "uid"],

  components: {
    Bubble,
    Context
  },

  setup() {

    return {
      calcChild
    };

  }

 })

</script>

<style lang="scss" scoped>

.message {
  width: 100vw;
  display: flex;
  flex-direction: column;
  padding-top: 9px;
  padding-bottom: 9px;
  animation-name: message-init-anim;
  animation-duration: 0.25s; 
}

@keyframes message-init-anim {
  from {
    opacity: 0;
  } to {
    opacity: 1;
  }
}

.message:first-child {
  margin-top: 55px;
}

.message:last-child {
  margin-bottom: 6px;
}

.client-message {
  @extend .message;
  align-items: flex-end;
}

.ai-message {
  @extend .message;
  align-items: flex-start;
}

</style>


