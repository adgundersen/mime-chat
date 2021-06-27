<template>
  <div :class="`bubble ${modifier}-bubble ${modifier}-${child}`">
    {{ content }}
  </div>
</template>

<script lang='ts'>

 import { defineComponent, ref, onMounted } from 'vue';

 export default defineComponent({
  name: "Bubble",

  props: ["modifier", "content", "child"],

  setup(props) {

    onMounted(() => {

    });

    return {

    };

  }

 })

</script>

<style lang="scss" scoped>

.bubble {
  position: relative;
  max-width: 66vw;
  font-family: "SF Pro Text";
  font-size: 14px;
  padding: 10px;
  border-radius: 18px;
  margin-left: 15px;
  margin-right: 15px;
  margin-bottom: 4px;
  // animation-name: bubble-init-anim;
  // animation-duration: 0.5s;
}

@keyframes bubble-init-anim {
  from {
    opacity: 0;
    transform: translateY(25px);
  } to {
    opacity: 1;
    transform: translateY(0px);
  }
}

.ai-bubble {
  background-color: #FFFFFF;
}

.client-bubble {
  color: white;
  background-color: #58C4FD;
}

.ai-first-child {
  border-bottom-left-radius: 9px;
}

.ai-middle-child {
  border-top-left-radius: 9px;
  border-bottom-left-radius: 9px;
}

.ai-last-child {
  border-top-left-radius: 9px;
}

.client-first-child {
  border-bottom-right-radius: 9px;
}

.client-middle-child {
  border-top-right-radius: 9px;
  border-bottom-right-radius: 9px;
}

.client-last-child {
  border-top-right-radius: 9px;
}

.ai-none-child, .client-none-child {
  border-top-right-radius: 9px;
}


// .notify {
//   position: absolute;
//   width: 12px;
//   height: 12px;
//   border-radius: 50%;
//   background-color: #58D9FF;
//   top: -5px;
//   left: -5px;
//   border: 2px solid #EBEBEB;
//   transform: scale(0);

//   animation-name: notify-anim;
//   animation-duration: 5s;
// }

// @keyframes notify-anim {
//   0%, 90% {
//     transform: scale(1);
//   }
//   100% {
//     transform: scale(0);
//   }
// }

</style>