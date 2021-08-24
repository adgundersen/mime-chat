<template>
  <div
    id="inputItem"
    class="input-item"
    :class="{ playing: recording }"
    :style="{ top: `${elementY}px`, left: `${elementX}px` }"
  >

    <!-- show the profile photo in the center of the input item -->
    <div>{{ profile.photo }}</div>

    <!-- Recording animation on space bar -->
    <span v-if="recording" class="play"></span>
    <span v-if="recording" class="pause"></span>

    <!-- Show text input on key-down -->
    <input
      id="textInput"
      type="text"
    />

  </div>
</template>

<script lang="ts">

import { defineComponent, watch } from "vue";
import draggify from "@/render/composables/useDraggify";
import { profile } from "@/render/shared/profile";
import { recording } from "@/render/shared/audio";
import { animateAudioInput } from "@/render/components/controllers/helpers";

import useTextInputController from
  "@/render/components/controllers/inputItem.control.text";
  "@/render/components/controllers/inputItem.control.audio";

export default defineComponent({
  name: "InputItem",

  setup() {

    // Default values for position.
    const xStart = 15;
    const yStart = window.innerHeight - 200;

    // Calculate position of inputItem on drag.
    const { elementX, elementY } = draggify("inputItem", xStart, yStart, 15);

    // Controllers for text and audio.
    const { typing } = useTextInputController(elementX)

    // Control rec icon (red dot upper right of UI)
    const { show, hide } = animateAudioInput();
    watch(recording, (val, _oldval) => {
      recording ? show() : hide();
    });

    return {
      profile,
      elementX,
      elementY,
      recording
    };
  },
});
</script>

<style lang="scss" scoped>

.input-item {
  position: absolute;

  display: flex;
  align-items: center;
  justify-content: center;

  padding: 0;

  width: 40px;
  height: 40px;

  z-index: 3;

  // To prevent window drag when overlapping with titlebar.
  -webkit-app-region: no-drag;

  // border: 4px solid #C6C6C6;
  border-radius: 50%;

  // Set opacity here to not affect child.
  background-color: rgba(235, 235, 235, 0.75);

  cursor: pointer;

  box-shadow: 0px 0px 10px 0px rgba(0,0,0,0.15);

  .play,
  .pause {
    z-index: 5;
    &::before,
    &::after {
      -webkit-border-radius: 1000px;
      -moz-border-radius: 1000px;
      border-radius: 1000px;
      content: "";
      position: absolute;
      height: 2.35em;
      width: 2.35em;
      left: 50%;
      transform: translate(-50%, -50%);
      top: 50%;
      z-index: 0;
    }
  }
  .play::before {
    box-shadow: 0 0 0 rgba(195, 195, 195, 0);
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
        -moz-animation: circle1 1.5s infinite ease-in-out;
        -o-animation: circle1 1.5s infinite ease-in-out;
        -webkit-animation: circle1 1.5s infinite ease-in-out;
        animation: circle1 1.5s infinite ease-in-out;
      }
      &::after {
        -moz-animation: circle2 2.2s infinite ease-in-out;
        -o-animation: circle2 2.2s infinite ease-in-out;
        -webkit-animation: circle2 2.2s infinite ease-in-out;
        animation: circle2 2.2s infinite ease-in-out;
      }
    }
  }
}

.rec-icon {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: red;
  transform: translate(14px);

  animation-name: rec;
  animation-duration: 0.5s;
}

@keyframes rec {
  from {
    transform: translate(14px) scale(0.3);
  }
  to {
    transform: translate(14px) scale(1.0);
  }
}

@keyframes circle1 {
  0%,
  100% {
    box-shadow: 0 0 0 0.4em rgba(195, 195, 195, 0.4);
  }
  25% {
    box-shadow: 0 0 0 0.15em rgba(195, 195, 195, 0.15);
  }
  50% {
    box-shadow: 0 0 0 0.55em rgba(195, 195, 195, 0.55);
  }
  75% {
    box-shadow: 0 0 0 0.25em rgba(195, 195, 195, 0.25);
  }
}

@keyframes circle2 {
  0%,
  100% {
    box-shadow: 0 0 0 0.25em rgba(195, 195, 195, 0.15);
  }
  25% {
    box-shadow: 0 0 0 0.4em rgba(195, 195, 195, 0.3);
  }
  50% {
    box-shadow: 0 0 0 0.15em rgba(195, 195, 195, 0.05);
  }
  75% {
    box-shadow: 0 0 0 0.55em rgba(195, 195, 195, 0.45);
  }
}

#textInput {
  position: absolute;

  opacity: 0;

  min-width: 150px;
  height: 16px;

  border-radius: 18px;

  padding: 10px;
  margin-right: 10px;
  margin-left: 10px;

  outline: none;
  border: none;
  pointer-events: none;

  background-color: white;

  z-index: -1;

  box-shadow: 0px 0px 10px 0px rgba(0,0,0,0.15);

  transform: translateX(50px) scale(0.3);

}

</style>
