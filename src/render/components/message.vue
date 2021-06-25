<template>
  <div :id="uid" :class="`${modifier}-message`">

    <Bubble
      v-for="(val, index) in content"
      :modifier="modifier"
      :content="val"
      :child="calcChild(index, content.length)"
    />

    <span class="context">
      <div v-if="modifier==='ai'" class="avatar"></div>
      {{ contextRef }}
    </span>

  </div>
</template>

<script lang='ts'>

 import { defineComponent, ref, Ref, onMounted, watch } from 'vue';
 import Bubble from "@/render/components/bubble.vue";
 import { annotateAnim, calcChild } from "@/render/components/controllers/helpers";

 export default defineComponent({
  name: "Message",

  props: ["modifier", "content", "context", "uid"],

  components: {
    Bubble
  },

  setup(props) {

    const contextRef = ref(" ");
    contextRef.value = props.context;

    watch(() => props.context, (val: string, oldval: string) => {
      annotateAnim(props.uid, val, contextRef);
    });

    onMounted(() => {

    });

    return {
      calcChild,
      contextRef
    };

  }

 })

</script>

<style lang="scss" scoped>

  .message {
    width: 100vw;
    display: flex;
    flex-direction: column;
    padding-top: 9px;
    padding-bottom: 9px;
    animation-name: message-init-anim;
    animation-duration: 0.5s; 
  }

  @keyframes message-init-anim {
    from {
      opacity: 0;
      transform: translateY(50px);
    } to {
      opacity: 1;
      transform: translateY(0px);
    }
  }

  .message:first-child {
    margin-top: 55px;
  }

  .message:last-child {
    margin-bottom: 18px;
  }

  .client-message {
    @extend .message;
    align-items: flex-end;
  }

  .ai-message {
    @extend .message;
    align-items: flex-start;
  }

  .context {
    position: relative;
    display: flex;
    align-items: center;
    font-family: "SF Compact Display";
    font-size: 12px;
    font-weight: bold;
    margin-top: 5px;
    margin-right: 15px;
    margin-left: 15px;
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


