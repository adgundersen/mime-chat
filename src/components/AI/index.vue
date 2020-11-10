<template>
  <defs>
    <radialGradient
      id="radial-gradient"
      cx="0.5"
      cy="1"
      :r="radius"
      gradientTransform="translate(-1.489 1.5) rotate(-90) scale(1 1.989)"
      gradientUnits="objectBoundingBox"
    >
      <stop offset="0" stop-color="#fff" />
      <stop id="sound" offset="1" stop-color="rgb(230, 230, 23)" />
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
import { defineComponent, onMounted, ref, inject, watch } from "vue";
export default defineComponent({
  name: "AI",
  setup() {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const analyzer = audioCtx.createAnalyser();
    analyzer.fftSize = 2048;
    const xInitial = 24;
    const xFinal = 640;
    // analyzer.minDecibels = -90;
    analyzer.smoothingTimeConstant = 0.85;
    const dataArray = new Uint8Array(analyzer.frequencyBinCount);
    const sampleRate = 16000;
    let gradient;
    const radius = ref(0);
    const think = ref(false);
    const aiOffset = ref(1);

    const anime = inject("animejs");

    onMounted(() => {
      gradient = document.getElementById("radial-gradient");

      // anime({
      //   targets: gradient,
      //   cy: "1.3",
      //   loop: true,
      //   direction: "alternate",
      //   easing: "easeInOutCirc",
      // });
    });

    function convertBlock(buffer) {
      // incoming data is an ArrayBuffer
      const incomingData = new Uint8Array(buffer); // create a uint8 view on the ArrayBuffer
      const l = incomingData.length; // length, we need this for the loop
      const outputData = new Float32Array(incomingData.length); // create the Float32Array for output
      for (let i = 0; i < l; i++) {
        outputData[i] = (incomingData[i] - 128) / 128.0; // convert audio to float
      }
      return outputData; // return the Float32Array
    }

    window.ipcRenderer.on("think", (event, think) => {
      console.log("think", think);
    });

    window.ipcRenderer.on("render-audio", (event, payload) => {
      const floatArray = convertBlock(payload.audio.buffer);
      const buffer = audioCtx.createBuffer(1, floatArray.length, sampleRate);
      buffer.copyToChannel(floatArray, 0, 0);
      const source = audioCtx.createBufferSource();
      source.buffer = buffer;
      source.connect(analyzer);
      source.start();
      analyzer.getByteFrequencyData(dataArray);
      const dataView = dataArray.slice(xInitial, xFinal);
      const sum = dataView.reduce((a, b) => a + b);
      const average = sum / dataView.length;
      const scaled = average / 255;
      const zeroed = scaled - 0.6;
      if (zeroed > 0) {
        radius.value = zeroed;
      }
      const amplified = zeroed;
      if (payload.speech === think) {
        return;
      } else {
        think.value = payload.speech;
      }
    });

    watch(think, (think, prevThink) => {
      if (think) {
        aiOffset.value = 0.7;
        anime({
          targets: gradient,
          cy: "0.7",
          complete: function () {
            anime({
              targets: gradient,
              cy: "1.3",
              loop: true,
              direction: "alternate",
              easing: "easeInOutCirc",
            });
          },
          // loop: true,
          // direction: "alternate",
          // easing: "easeInOutCirc",
        });
      } else {
        aiOffset.value = 1;
        anime({
          targets: gradient,
          cy: "1",
          loop: false,
          easing: "easeInOutCirc",
          offset: "-=100",
        });
      }
    });
    return {
      radius,
      aiOffset,
    };
  },
});
</script>
