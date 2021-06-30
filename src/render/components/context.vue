<template>
  <span :class="`context ${modifier}-context`">
    <div v-if="modifier==='ai'" class="avatar"></div>
    {{ contextRef }}
  </span>
</template>

<script lang='ts'>

 import { defineComponent, ref, watch } from 'vue';
 import { annotateAnim } from "@/render/components/controllers/helpers";

 export default defineComponent({
  name: "Context",

  props: ["modifier", "context", "uid"],

  setup(props) {

    const contextRef = ref(" ");
    contextRef.value = props.context;

    watch(() => props.context, (val: string, _oldval: string) => {
      annotateAnim(props.uid, val, contextRef);
    });

    return {
      contextRef
    };

  }

 })

</script>

<style lang="scss" scoped>

.context {
  position: relative;
  min-height: 14px;
  display: flex;
  align-items: center;
  font-family: "SF Compact Display";
  font-size: 12px;
  font-weight: bold;
  margin-top: 5px;
}

.ai-context {
  margin-left: 15px;
}

.client-context {
  margin-right: 15px;
}

.avatar {
  margin-right: 5px;
  width: 30px;
  height: 30px;
  background-color: white;
  border-radius: 15px;
}

.playing {
  animation-name: message-playback-anim;
  animation-duration: 2s;
  animation-iteration-count: infinite;
}

@keyframes message-playback-anim {
  0%,
  100% {
    box-shadow: 0 0 0 0.4em rgba(195, 195, 195, 0.4), 0 0 0 0.25em rgba(195, 195, 195, 0.15);
  }
  25% {
    box-shadow: 0 0 0 0.15em rgba(195, 195, 195, 0.15), 0 0 0 0.4em rgba(195, 195, 195, 0.3);
  }
  50% {
    box-shadow: 0 0 0 0.55em rgba(195, 195, 195, 0.55), 0 0 0 0.15em rgba(195, 195, 195, 0.05);
  }
  75% {
    box-shadow: 0 0 0 0.25em rgba(195, 195, 195, 0.25), 0 0 0 0.55em rgba(195, 195, 195, 0.45);
  }
}

</style>