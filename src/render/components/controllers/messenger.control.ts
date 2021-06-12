import { ref } from 'vue';
import useScroll from "@/render/composables/scroll";

const canvas = ref();

/* seed the canvas with messages */
const seedCanvas = (messages: Message[]) => {
  canvas.value = messages;
}

const addMessage = (message: Message) => {
  canvas.value.push(message);
}

const updateMessage = (message: Message) => {

  let target_message = canvas.value.filter((m: Message) => {
      return m.uid = message.uid;
  })[0];

  if (target_message) {
    target_message = message;
  }

}

export default function useMessages() {

  const { updateScrollRef, adjustScroll } = useScroll("messenger");

  return {
    canvas,
    seedCanvas,
    addMessage,
    updateMessage
  };

}