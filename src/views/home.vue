<template>
  <HomeComponent />
</template>

<script lang="ts">

import { defineComponent } from "vue";
import HomeComponent from "@/components/home/index.vue";

export default defineComponent({
    
  name: "Home",
  components: { HomeComponent },

});

</script>
