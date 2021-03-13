import { ref } from 'vue';
import { RenderMessage, Annotation } from "@/types/message/index";

const messagesKey = "CRIMATA_MESSAGES";
const sizeLimit = 200;

// list of messages where the first item is the oldest message.
const messages = ref(new Map());

// get stored messages.
const messagesString = window.localStorage.getItem(messagesKey);

if (messagesString) {
  // parse stored messages.
  const parsed = JSON.parse(messagesString);
  // set messages.
  messages.value = new Map(Object.entries(parsed));
}

// utility function to remove oldest message from the messages map. 
function deleteOldest() { 
   // create array of map keys and get the key of the oldest message.
   const lastKey = Array.from(messages.value.keys()).shift();

   messages.value.delete(lastKey);
}

export default function useMessages() {

    const addMessage = (m: RenderMessage) => {
      console.log(`Adding message: ${m.content.text}`)

      // check for message limit before setting a new message.
      if (messages.value.size >= sizeLimit) deleteOldest();
      
      messages.value.set(m.uid, m);
    }

    const updateMessage = (m: Annotation) => {
        // update message if in the map.
        if (messages.value.has(m.uid)) {
            messages.value.get(m.uid).context = m.context;
            messages.value.get(m.uid).content.text = m.text;
        }
    }

    const saveMessages = () => {
        // de-reactivate message data before saving.
        const messageData = Object.fromEntries(messages.value);
        window.localStorage.setItem(messagesKey, JSON.stringify(messageData));
    }

    return {
      messages,
      saveMessages,
      addMessage,
      updateMessage
    }
}