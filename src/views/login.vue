<template>
    <LoginComponent />
</template>

<script lang="ts">

import { defineComponent } from "vue";
import LoginComponent from "@/components/login/index.vue";

export default defineComponent({

  name: "Login",
  components: { LoginComponent },

});

</script>