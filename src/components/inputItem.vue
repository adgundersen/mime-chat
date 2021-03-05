<template>
  <div id=inputItem
    class="player-controls playing"
    :style="{ top: `${inputItemY}px`, left: `${inputItemX}px` }">
    <span :style="{ top: `${inputItemY}px`, left: `${inputItemX}px` }" class="play"></span>
    <span :style="{ top: `${inputItemY}px`, left: `${inputItemX}px` }" class="pause"></span>
  </div>
</template>

<script lang="ts">

import { defineComponent, onMounted, ref, onUnmounted } from "vue";
import { calcSideProximity, calcPosition } from "./helpers"

export default defineComponent({
  name: "InputItem",
  setup() {

    let element: HTMLElement | null;

    // Cords of inputItem.
    const inputItemX = ref(0)
    const inputItemY = ref(0)

    // Position of inputItem on terms of percentage of window.
    let percentX: number
    let percentY: number

    // How close inputItem is to closest X or Y side.
    let xShort: number
    let yShort: number

    //---Event Handlers-----------------------------------------------

    // Update the position of inputItem on mouse dragging.
    const onMouseMove = (e: any) => {
      element = document.getElementById('inputItem')

      if (element) {

        const inputItemRect = element.getBoundingClientRect()
        inputItemX.value = inputItemRect.left + e.movementX
        inputItemY.value = inputItemRect.top + e.movementY

      }

    }

    // Add an event listener for dragging.
    const onMouseDown = (_e: any) => {
      window.addEventListener('mousemove', onMouseMove, true);
    }

    // Update position references when user is done moving inputItem.
    const onMouseUp = (_e: any) => {
      window.removeEventListener('mousemove', onMouseMove, true);

      const winW = window.innerWidth
      const winH = window.innerHeight

      xShort = calcSideProximity(inputItemX.value, winW)
      yShort = calcSideProximity(inputItemY.value, winH)

      percentX = inputItemX.value / winW
      percentY = inputItemY.value / winH

      console.log(`Pos refs updated: \n
          percentX: ${percentX}, percentY: ${percentY} \n
          xShort: ${xShort}, yShort: ${yShort}`
      )
    }

    // Update position of inputItem on windowResize.
    const onWindowResize = (_e: any) => {
      const winW = window.innerWidth
      const winH = window.innerHeight

      inputItemX.value = calcPosition(inputItemX.value, percentX, xShort, winW)
      inputItemY.value = calcPosition(inputItemY.value, percentY, yShort, winH)

    }

    //---------------------------------------------------------------

    onMounted(() => {
      element = document.getElementById('inputItem')

      if (element) {
        element.addEventListener('mousedown', onMouseDown, false);
      }

      window.addEventListener("mouseup", onMouseUp, false)

      // Initialize the positional references.
      percentX = inputItemX.value / window.innerWidth
      percentY = inputItemY.value / window.innerHeight

      xShort = calcSideProximity(inputItemX.value, window.innerWidth)
      yShort = calcSideProximity(inputItemX.value, window.innerHeight)

      // Then, we can listen for window resize.
      window.addEventListener('resize', onWindowResize, false)
    });

    // Initialize the coordinants.
    inputItemX.value = 600 - 38 - 20
    inputItemY.value = 500 - 38 - 20

    // remove event listeners
    onUnmounted(() => {
        window.removeEventListener('resize', onWindowResize);
        window.removeEventListener('mouseup', onMouseUp);
        if (element) element.removeEventListener('mousedown', onMouseDown);
    })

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


    background-color: white;
    border: 4px solid #C3C3C3;
  }
 .player-controls {
   .play, .pause {
      z-index: 5;  
      &::before, &::after {
         -webkit-border-radius: 1000px;
         -moz-border-radius: 1000px;
         border-radius: 1000px;
         content: "";
         position: absolute;
         height: 2.4em;
         width: 2.4em;
         left: 50%;
         transform: translate(-50%, -50%); 
         top: 50%;
         z-index: 0;
      }
   }
   .play::before {
      box-shadow: 0 0 0 rgba(255, 255, 255, 0);
   }
   .pause {
      opacity: 0;
   }
   &.playing {
      .play {
         opacity: 0;
      }
      .pause {
         opacity: 1;
         &::before {
            -moz-animation: audio1 1.5s infinite ease-in-out;
            -o-animation: audio1 1.5s infinite ease-in-out;
            -webkit-animation: audio1 1.5s infinite ease-in-out;
            animation: audio1 1.5s infinite ease-in-out;
         }
         &::after {
            -moz-animation: audio2 2.2s infinite ease-in-out;
            -o-animation: audio2 2.2s infinite ease-in-out;
            -webkit-animation: audio2 2.2s infinite ease-in-out;
            animation: audio2 2.2s infinite ease-in-out;
         }
      }
   }
   &:hover {
      .play::before {
         box-shadow: 0 0 12px rgba(255, 238, 125, 0.8);
      }
   }
}

.animate-audio1 {
   -moz-animation: audio1 1.5s infinite ease-in-out;
   -o-animation: audio1 1.5s infinite ease-in-out;
   -webkit-animation: audio1 1.5s infinite ease-in-out;
   animation: audio1 1.5s infinite ease-in-out;
}
@keyframes audio1 {
   0%,
   100% {
      box-shadow: 0 0 0 0.4em rgba(255, 255, 255, 0.4);
   }
   25% {
      box-shadow: 0 0 0 0.15em rgba(255, 255, 255, 0.15);
   }
   50% {
      box-shadow: 0 0 0 0.55em rgba(255, 255, 255, 0.55);
   }
   75% {
      box-shadow: 0 0 0 0.25em rgba(255, 255, 255, 0.25);
   }
}
.animate-audio2 {
   -moz-animation: audio2 2.2s infinite ease-in-out;
   -o-animation: audio2 2.2s infinite ease-in-out;
   -webkit-animation: audio2 2.2s infinite ease-in-out;
   animation: audio2 2.2s infinite ease-in-out;
}
@keyframes audio2 {
   0%,
   100% {
      box-shadow: 0 0 0 0.25em rgba(255, 255, 255, 0.15);
   }
   25% {
      box-shadow: 0 0 0 0.4em rgba(255, 255, 255, 0.3);
   }
   50% {
      box-shadow: 0 0 0 0.15em rgba(255, 255, 255, 0.05);
   }
   75% {
      box-shadow: 0 0 0 0.55em rgba(255, 255, 255, 0.45);
   }
} 

</style>
