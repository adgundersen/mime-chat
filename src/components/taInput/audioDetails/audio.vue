<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    :width="bubbleWidth"
    height="34"
    :x="center"
    y="440"
    rx="10"
    class="audioInput"
  >
    <g id="Group_126" data-name="Group 126" transform="translate(0 0)" rx="10">
      <rect
        id="Rectangle_478"
        data-name="Rectangle 478"
        :width="bubbleWidth"
        height="34"
        rx="10"
        transform="translate(0 0)"
        fill="#b9b9b9"
      />
      <svg>
        <g
          rx="20"
          id="Group_125"
          data-name="Group 125"
          v-for="(path, index) in paths"
          :key="path.identifier"
        >
          <path
            :key="index"
            id="path"
            :data-name="path.identifier"
            :d="path.d"
            :transform="`translate(${path.offset} 0)`"
            fill="none"
            :stroke="path.color"
            stroke-linecap="round"
            stroke-width="1.5"
          />
        </g>
      </svg>
    </g>
  </svg>
</template>

<script lang="ts">
import { defineComponent, computed, inject } from "vue";
export default defineComponent({
  name: "AudioStream",
  props: {
    bubbleWidth: Number,
    paths: Array,
  },
  setup(props) {
    const emitter: any = inject("mitt");

    const center = computed(() => {
      if (props.bubbleWidth) {
        return 175 - props.bubbleWidth / 2;
      }
    });
    return { center };
  },
});
</script>
