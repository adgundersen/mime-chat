<template>
    <!-- <UIindex />
         <Microphone /> -->
    <InputItem />

</template>

<script lang="ts">
 import { defineComponent } from 'vue';
 // import UIindex from "@/components/UI/index.vue";
 // import Microphone from "@/components/microphone/index.vue";
 import InputItem from "@/components/UI/UIDetails/inputItem.vue";

 export default defineComponent({
     name: "HomeIndex",
     components: { InputItem },
 });

</script>

<style></style>
