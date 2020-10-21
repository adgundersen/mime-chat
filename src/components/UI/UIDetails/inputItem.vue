<template>
    <svg
      version="1.1"
      xmlns="http://www.w3.org/2000/svg"
      xmlns:xlink="http://www.w3.org/1999/xlink"
      width="500"
    >
  <g
  >
    <rect
      x="30"
      y="10"
      width="500"
      height="100"
      rx="20"
      fill="#61b4f4"
    />
    <text
      font-size="14"
      font-family="SF Pro"
    >
      <tspan
           dy="16"
           x="0"
      >
        {{ input }}
      </tspan>
    </text>
  </g>
    </svg>
</template>

<script>
 import { defineComponent, ref, onUnmounted } from "vue";
 export default defineComponent({
     name: "InputItem",
     setup() {
        const input = ref("");

         function handleInput(e) {
           const inputCode = e.keyCode;
           const cmd = String.fromCharCode(inputCode).toLowerCase();

             switch(inputCode) {
                case 13:
                  console.log('enter was pressed');
                  break;
                case 8:
                  console.log('delete was pressed');
                  input.value = input.value.slice(0, -1);
                  break;
                 default:
                  input.value += cmd;
             }
         }

         window.addEventListener("keydown", handleInput);

         onUnmounted(() => {
            window.removeEventListener("keydown", handleInput);
         })

         return {
             input
         }
     }
 })
</script>
