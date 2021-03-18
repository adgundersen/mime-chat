import { ref } from 'vue';
import useScroll from "@/modules/scroll";
import { RenderMessage, Annotation } from "@/types/message/index";

const messagesKey = "CRIMATA_MESSAGES";
const sizeLimit = 200;

// list of messages where the first item is the oldest message.
const messages = ref(new Map());

// Get stored messages.
const messagesString = window.localStorage.getItem(messagesKey);

if (messagesString) {
  // parse stored messages.
  const parsed = JSON.parse(messagesString);
  // set messages.
  messages.value = new Map(Object.entries(parsed));
}

// Remove oldest message from the messages map. 
function deleteOldest() { 
   const lastKey = Array.from(messages.value.keys()).shift();
   messages.value.delete(lastKey);
}

//---Message Grouping-----------------------------------------------

let prevRef: string;
let activeGroup = false;

const updateGrouping = (currentMessageRef: string) => {
  if (prevRef) {

    // Get references to the two most recent messages.
    const prev = messages.value.get(prevRef)
    const current = messages.value.get(currentMessageRef)

    // See if they should be grouped.
    if (current.time < prev.time + 20000) {
      if (prev.modifier === current.modifier) {
        if (prev.context === current.context) {

          // Update grouping accordingly.
          if (activeGroup) {
            prev.isChild = "middle";
          } 

          else {
            prev.isChild = "first";
          }

          current.isChild = "last";
          activeGroup = true;
        }

        // If messages unrealated, reset activeGroup.
        else {
          activeGroup = false;
        }
      }
    }
  }
  prevRef = currentMessageRef;
}

//------------------------------------------------------------------


export default function useMessages() {

    // Control the scrolling.
    const { updateScrollRef, adjustScroll } = useScroll("messenger");

    // Add a new message to the view.
    const addMessage = (message: RenderMessage) => {
      updateScrollRef()

      if (messages.value.size >= sizeLimit) {
        deleteOldest();
      }

      messages.value.set(message.uid, message);

      setTimeout(adjustScroll, 20);
      updateGrouping(message.uid)
    }

    // Update an existing message in the view.
    const updateMessage = (a: Annotation) => {
        updateScrollRef()

        // update message if in the map.
        const message = messages.value.get(a.uid)
        message.context = a.context
        message.content.text = a.text

        setTimeout(adjustScroll, 20);
    }

    // Used in App.vue on shutdown.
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