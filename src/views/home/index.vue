<template>
  <Messenger />
</template>

<script lang="ts">
import { defineComponent } from "vue";
import Messenger from "@/components/messenger/index.vue";
export default defineComponent({
  name: "HomeIndex",
  components: { Messenger },
});
</script>
