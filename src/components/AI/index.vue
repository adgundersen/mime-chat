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
      <stop id="sound" offset="1" stop-color="#e6e6e6" />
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
import { defineComponent, onMounted, ref } from "vue";
export default defineComponent({
  name: "AI",
  setup() {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const analyzer = audioCtx.createAnalyser();
    analyzer.fftSize = 256;
    const dataArray = new Uint8Array(analyzer.frequencyBinCount);
    const sampleRate = 16000;
    let gradient;
    const amplitude = ref(0);

    onMounted(() => {
      gradient = document.getElementById("sound");
    });

    function convertBlock(buffer) {
      // incoming data is an ArrayBuffer
      const incomingData = new Uint8Array(buffer); // create a uint8 view on the ArrayBuffer
      let i,
        l = incomingData.length; // length, we need this for the loop
      const outputData = new Float32Array(incomingData.length); // create the Float32Array for output
      for (i = 0; i < l; i++) {
        outputData[i] = (incomingData[i] - 128) / 128.0; // convert audio to float
      }
      return outputData; // return the Float32Array
    }

    window.addEventListener("load", function (e) {
      window.ipcRenderer.on("render-audio", (event, audio) => {
        const floatArray = convertBlock(audio.buffer);
        const buffer = audioCtx.createBuffer(1, floatArray.length, sampleRate);
        buffer.copyToChannel(floatArray, 0, 0);
        const source = audioCtx.createBufferSource();
        source.buffer = buffer;
        source.connect(analyzer);
        source.start();
        visualize();
      });
    });

    const render = () => {
      // whatever you want to do per frame of animation

      const range = 64;
      const interval = range / 6;

      const sensitivity = 0.25;

      const min = 0;
      const max = 25;

      let channel = 1;

      const to = Math.floor(interval * channel);
      const from = Math.ceil(to - interval);
      const segment = dataArray.slice(from, to);

      const sum = segment.reduce((a, b) => a + b);
      const average = sum / segment.length;
      console.log(average);
      // let height = sensitivity * average;
      //
      // height = Math.max(min, Math.min(max, height));
      //
      // height = height + 230;
      //
      // // we have to write a function what scales between
      // gradient.setAttribute(
      //   "stop-color",
      //   `rgb(${height}, ${height}, ${height})`
      // );
    };

    function visualize() {
      requestAnimationFrame(visualize);
      analyzer.getByteFrequencyData(dataArray);
      render();
    }
  },
});
</script>
