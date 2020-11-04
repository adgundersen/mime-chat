<template>
  <defs>
    <linearGradient
      id="linear-gradient"
      x1="0.5"
      y1="-1.438"
      x2="0.5"
      y2="0.633"
      gradientUnits="objectBoundingBox"
    >
      <stop offset="0" stop-color="#fff33b" stop-opacity="0" />
      <stop offset="0.152" stop-color="#ffde46" stop-opacity="0.141" />
      <stop offset="0.467" stop-color="#ffa764" stop-opacity="0.435" />
      <stop offset="0.581" stop-color="#ff916f" stop-opacity="0.541" />
      <stop offset="1" stop-color="#ff5782" />
    </linearGradient>
    <linearGradient
      id="linear-gradient-2"
      x1="0.498"
      y1="0.728"
      x2="0.498"
      y2="-0.433"
      gradientUnits="objectBoundingBox"
    >
      <stop offset="0" stop-color="#f7cf83" />
      <stop offset="1" stop-color="#fff" />
    </linearGradient>
    <rect id="rect" width="29" height="29" rx="10" />
    <clipPath id="clip">
      <use xlink:href="#rect" />
    </clipPath>
  </defs>

  <g id="titlebar" transform="translate(0, 0)">
    <g data-name="Group 73" transform="translate(20 20)">
      <ellipse
        id="Oval"
        cx="8.134"
        cy="8.134"
        rx="8.134"
        ry="8.134"
        transform="translate(0 0)"
        fill="url(#linear-gradient)"
      />
      <ellipse
        id="Oval-2"
        data-name="Oval"
        cx="8.134"
        cy="8.134"
        rx="8.134"
        ry="8.134"
        transform="translate(27 0)"
        fill="url(#linear-gradient-2)"
      />
    </g>
  </g>
</template>

<script lang="ts">
import { defineComponent } from "vue";
export default defineComponent({
  name: "TitleBar",
});
</script>
