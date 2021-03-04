<template>
  <div id=inputItem 
    :style="{ top: `${inputItemY}px`, left: `${inputItemX}px` }">
    
  </div>
</template>

<script lang="ts">

import { defineComponent, onMounted, ref, onUnmounted } from "vue";

export default defineComponent({
  name: "InputItem",

  setup() {

    let inputItemX = ref(0)
    let inputItemY = ref(0)

    let xShort: object = {
      distance: Number,
      side: String
    }

    let percentX: number;
    let percentY: number;

    // Draggable on mousedown.
    const mouseDown = (e: any) => {
       window.addEventListener('mousemove', divMove, true);
    }

    // Update the positional refs.
    const mouseUp = (e: any) => {
      window.removeEventListener('mousemove', divMove, true);



      const winW = window.innerWidth
      const winH = window.innerHeight
      console.log(`Window dimensions: W${winW} H${winH}`)
      
    }

    // Called on mousemove event. Updates the inputItem cords when user is
    // dragging it.
    const divMove = (e: any) => {
      const element = document.getElementById('inputItem')

      if (element) {

        const inputItemRect = element.getBoundingClientRect()
        inputItemX.value = inputItemRect.left + e.movementX
        inputItemY.value = inputItemRect.top + e.movementY

      }

    }

    // Adjust position of inputItem on window resize.
    // If inputItem is within 10% of corner, keep the distances from that
    // corner fixed, else resize relative to percentages.
    const handleResize = (e: any) => {

      // Adjust X:
      // Is X close to a vertical side?
      // If so: position fixed
      if (inputItemX.onSide) {

        if (inputItemX.rightSide) {
          inputItemX.value = window.innerWidth - xShort
        } else {
          inputItemX.value = xShort
        }

      // Else: position relative
      } else {
        inputItemX.value = window.innerWidth * percentX
      }

    // Initialize InputPosition.
    inputItemX.value = 300
    inputItemY.value = 300
    percentX = 0.5
    percentY = 0.5

    onMounted(() => {

      const element = document.getElementById('inputItem')

      if (element) {
        element.addEventListener('mousedown', mouseDown, false);
      }

      window.addEventListener('mouseup', mouseUp, false);
      window.addEventListener('resize', handleResize, false)

    });

    return {
      inputItemX,
      inputItemY
    }
  }

});

</script>

<style lang="scss" scoped>

  #inputItem {
    position: absolute;

    width: 30px;
    height: 30px;

    border-radius: 19px;

    z-index: 20;

    top: 200px;
    right: 0px;

    border-style: solid;
    border-width: 4px;
    border-color: #C3C3C3;

    background-color: white;

  }

</style>