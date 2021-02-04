<template>
    <Login />
</template>

<script lang="ts">

import { defineComponent } from "vue";
import Login from "@/components/login/index.vue";

export default defineComponent({

  name: "Login",
  components: { Login },

});

</script>