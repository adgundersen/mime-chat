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






// Is the message div scrolled to the bottom?
let isScrolledToBottom: boolean;

// Update isScrolledToBottom
const updateScrollRef = () => {
  const e = document.getElementById("messenger")

  if (e) {
    isScrolledToBottom = e.scrollHeight - e.clientHeight <= e.scrollTop + 1
  }

}

// Adjust scroll after we add content to the messenger.
const adjustScroll = () => {
  const e = document.getElementById("messenger")

  if (e) {

    console.log(`Bottom? : ${isScrolledToBottom}`)
    console.log(e.scrollHeight)
    console.log(e.clientHeight)
    console.log(e.scrollTop)

    // // Scroll to bottom if isScrolledToBottom is true
    if (isScrolledToBottom) {
      e.scrollTop = e.scrollHeight - e.clientHeight
    }

  }

}





export default function useMessages() {

    const addMessage = (m: RenderMessage) => {
      updateScrollRef() // must update before we add new elements.

      console.log(`Adding message: ${m.content.text}`)

      // check for message limit before setting a new message.
      if (messages.value.size >= sizeLimit) deleteOldest();
      
      messages.value.set(m.uid, m);

      adjustScroll()
    }

    const updateMessage = (a: Annotation) => {
        updateScrollRef()

        console.log(`Updating message...`)

        // update message if in the map.
        const m = messages.value.get(a.uid)
        m.context = a.context
        m.text = a.text

        adjustScroll()

        return m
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