<template>
  {{ input }}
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
