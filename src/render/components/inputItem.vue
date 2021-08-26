<template>
  <div
    id="input-item"
    :class="{ playing: recording }"
    :style="{ top: `${elementY}px`, left: `${elementX}px` }"
  >

    <!-- Show the profile photo in the center of the input item -->
    <!-- Background shadow animates on record -->
    <div id="profile">{{ profile.photo }}</div>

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

import useTextInputController from "@/render/components/controllers/inputItemControl";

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


#input-item {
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
