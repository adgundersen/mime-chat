<template>

  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="width" 
    height="height" 
    viewBox="0 0 100 46"
  >

    <rect 
      :id="item.id"
      :class="item.modifier" 
      :transform="position"

      width="width" height="height" rx="10" fill="#58c4fd"
    />

  </svg>

</template>

<script lang="ts">

import { defineComponent, computed, onMounted, ref, reactive } from "vue";

export default defineComponent({
  name: "TextBubble",

  props: {

    // Passing in the message contents.
    message: {
      type: Object,
      required: true,
    },

  },

  setup(props) {

    // The position of the bubble.
    const position = ref()

    // Calculate the position.
    computed(() => {

      const calculateX = () => {
        let x = 20 // side-padding

        if (props.message.modifier == 'sf') {
          x = window.innerWidth - 100 - 20
        }

        return x
      }

      const calculateY = () => {
        let y = 45 // top-padding

        if (previousMessage) {
          prev = document.getElementById(previousMessage)
          prevPosition = prev.getBoundingClientRect().height

          y = prevPosition + 15 // message-message padding
        }

        return y
      }

      let X = calculateX();
      let Y = calculateY();

      position.value = `translate(${X} ${Y})`;

    })

    return {
      position
    }
  },

});
</script>
