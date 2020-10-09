<template>
    Hello from vue home view
    <!-- <UIindex /> -->

</template>

<script lang="ts">
 import { defineComponent, onMounted } from 'vue';
 import UIindex from "@/components/UI/index.vue";

 export default defineComponent({
     name: "HomeIndex",
     components: { UIindex },
     setup() {
         let result;
         const getCwasm = async () => {
           await import('../../../crate/pkg').then(async module => {
                 result = await module.add(1, 2);
                 console.log(result);
           });
         }
         onMounted(() => {
             getCwasm();
         })
      },
 });

</script>

<style></style>
