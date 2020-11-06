<template>
  <defs>
    <radialGradient
      id="radial-gradient"
      cx="0.5"
      cy="1"
      r="0.54"
      gradientTransform="translate(-1.489 1.5) rotate(-90) scale(1 1.989)"
      gradientUnits="objectBoundingBox"
    >
      <stop offset="0" stop-color="#fff" />
      <stop offset="1" stop-color="#e6e6e6" />
    </radialGradient>
    <filter id="Rectangle_410" x="0" y="0" width="380" height="530" filterUnits="userSpaceOnUse">
      <feOffset dy="3" input="SourceAlpha" />
      <feGaussianBlur stdDeviation="5" result="blur" />
      <feFlood flood-opacity="0.129" />
      <feComposite operator="in" in2="blur" />
      <feComposite in="SourceGraphic" />
    </filter>
  </defs>

  <g transform="matrix(1, 0, 0, 1, 0, 0)" filter="url(#Rectangle_410)">
    <rect
      id="Rectangle_410-2"
      data-name="Rectangle 410"
      width="350"
      height="500"
      rx="20"
      fill="url(#radial-gradient)"
    />
  </g>
</template>

<script>
import { defineComponent } from "vue";
export default defineComponent({
  name: "AI",
  setup() {
    window.ipcRenderer.on("render-audio", (event, audio) => {
      console.log(audio);
    });
  },
});
</script>
