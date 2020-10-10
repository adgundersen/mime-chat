<template>
    <UIindex />
    <Microphone />

</template>

<script lang="ts">
 import { defineComponent, onMounted } from 'vue';
 import UIindex from "@/components/UI/index.vue";
 import Microphone from "@/components/microphone/index.vue";

 export default defineComponent({
     name: "HomeIndex",
     components: { UIindex, Microphone },
 });

</script>

<style></style>
