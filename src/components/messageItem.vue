<template>  
  <div
    class="message"
    :id="`${message.modifier}Message`"
    :key="message.id"
  >

    <!-- Three types of messages: self (sf), friend (fr), and crimata (ai) -->
    <!-- !denoted by the modifier attribute -->

    <!-- Includes bubble and context. -->
    <div class="messageBox" :id="`${message.modifier}MessageBox`">

      <!-- message bubble -->
      <div
        class="bubble"
        :id="`${message.modifier}Bubble`"
      >
        {{ message.content.text }}
      </div>

      <!-- message context -->
      <span class="context">

        <!-- Render Crimata icon or friend's initials. -->
        <div v-if="message.modifier == 'ai'" class="photo">
          <img src="@/assets/crimata.svg"/>
        </div>

        <!-- Render Crimata icon or friend's initials. -->
        <div v-if="message.modifier == 'fr'" class="photo">
          {{ message.context[0] }}
        </div>

        {{ message.context }}

      </span>

    </div>

  </div>
</template>

<script lang='ts'>

 import {defineComponent} from 'vue';

 export default defineComponent({
  name: "MessageItem",

  props: {
      message: {
        type: Object,
        required: true
      } 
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

  }

  .message:first-child {
    margin-top: 55px;
  }

  .message:last-child {
    margin-bottom: 18px;
  }

  #aiMessage {
    align-items: flex-start;
  }

  #sfMessage {
    align-items: flex-end;
  }

  #frMessage {
    align-items: flex-start;
  }

  .messageBox {
    display: flex;
    flex-direction: column;
  }

  #aiMessageBox {
    margin-left: 20px;
    align-items: flex-start;
  }

  #sfMessageBox {
    margin-right: 20px;
    align-items: flex-end;
  }

  #frMessageBox {
    margin-left: 20px;
    align-items: flex-start;
  }

  .bubble {
    max-width: 66vw;

    display: flex;
    flex-direction: column;

    font-family: "SF Pro Text";
    font-size: 14px;

    padding: 10px;

    border-radius: 10px;

    // Animate on render.
    animation-name: appear;
    animation-duration: 0.25s;
  }

  #aiBubble {
    background-color: white;
  }

  #sfBubble {
    background-color: #58c4fd;
    color: white;
  }

  #frBubble {
    background-color: white;
  }

  .context {
    display: flex;
    align-items: center;

    font-family: "SF Compact Display";
    font-size: 12px;
    font-weight: bold;
    margin-top: 5px;
  }

  .photo {
    display: flex;
    justify-content: center;
    align-items: center;

    margin-right: 5px;

    width: 30px;
    height: 30px;

    font-size: 14px;

    background-color: white;
    border-radius: 15px;
  }

  @keyframes appear {
    from {
      transform: scale(0.3);
    }
    to {
      transform: scale(1);
    }
  }

</style>