<template>

  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="100" 
    height="46" 
    :transform="position"
  >

    <rect 
      :id="message.id"
      :class="message.modifier" 

      width="100" height="46" rx="10" fill="#58c4fd"
    />

  </svg>

</template>

<script lang="ts">

import { defineComponent, computed, onMounted, ref, reactive } from "vue";

import calcMessagePosition from "./calcPosition";


export default defineComponent({
  name: "MessageBubble",

  props: {

    // DOM ID of the previous message.
    // Null if message is first child.
    anchor: {
      type: String,
      required: true
    },

    // Passing in the message contents.
    message: {
      type: Object,
      required: true
    },

  },

  setup(props) {

    // e.g. "translate(20 200)"
    const position = ref("");
    let anchorPosition: any;

    // Call to update the position variable.
    const updatePosition = () => {

      // First get anchor's position.
      if (props.anchor == "none") {
        anchorPosition = "none";
      }

      const m = document.getElementById(props.anchor)
      if (m) {
        anchorPosition = m.getBoundingClientRect().bottom
      }

      position.value = calcMessagePosition(
        props.message.modifier,
        100,
        window.innerWidth,
        anchorPosition
      );

      console.log(
        `Message: ${props.message.id}: \n
            Anchor: ${props.anchor}: ${anchorPosition} \n
            Position: ${position.value}`
      )

    }

    // Assign initial position.
    updatePosition();

    onMounted(() => {

      // We gotta know when the message above us changes position.

      // Add listener for window resize.
      window.addEventListener("resize", updatePosition);

    })

    return {
      position
    }

  },

});
</script>
