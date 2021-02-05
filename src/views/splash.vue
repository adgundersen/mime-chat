<template>
  <SplashComponent />
</template>

<script lang="ts">
    
import { defineComponent } from "vue";
import SplashComponent from "@/components/splash/index.vue"

export default defineComponent({

  name: "Splash",
  components: { SplashComponent },

});

</script>