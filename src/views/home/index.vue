<template>
    <UIindex />
</template>

<script lang="ts">
import { defineComponent, inject } from 'vue';
import UIindex from "@/components/UI/index.vue";
// import Microphone from "@/components/microphone/index.vue";

export default defineComponent({
  name: "HomeIndex",
  components: { UIindex },
  setup() {
    const emitter: any = inject("mitt");
    emitter.on('newSelfMessage', (payload: any) => console.log('foo', payload) )
  }
});
</script>
