import { ref } from 'vue';
import useScroll from "@/modules/scroll";
import { RenderMessage, Annotation } from "@/types/message/index";

const messages = ref(new Map()); // ze messages.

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
    const {
      setScroll, 
      updateScrollRef, 
      adjustScroll 
    } = useScroll("messenger");

    // Save message to local storage.
    const saveMessages = () => {
        const messageData = Object.fromEntries(messages.value);
        window.localStorage.setItem("crimata_messages", JSON.stringify(messageData));
    }

    // Load messages from local storage.
    const loadMessages = () => {
      const rawData = window.localStorage.getItem("crimata_messages");

      if (rawData) {
        const messageData = JSON.parse(rawData)
        messages.value = new Map(Object.entries(messageData));
      }

    }

    // Remove oldest message from the messages map. 
    function popMessage() { 
       const lastKey = Array.from(messages.value.keys()).shift();
       messages.value.delete(lastKey);
    }

    // Add a new message to the view.
    const addMessage = (message: RenderMessage) => {
      updateScrollRef()

      // Size limit of 200.
      if (messages.value.size >= 200) {
        popMessage();
      }

      messages.value.set(message.uid, message);

      setTimeout(adjustScroll, 20);
      updateGrouping(message.uid)
      saveMessages()
    }

    // Update an existing message in the view.
    const updateMessage = (a: Annotation) => {
        updateScrollRef()

        // update message if in the map.
        const message = messages.value.get(a.uid)
        message.context = a.context
        message.content.text = a.text

        setTimeout(adjustScroll, 20);
        saveMessages()
    }

    loadMessages()
    setTimeout(setScroll, 1000);
    console.log("loaded messages")

    return {
      messages,
      saveMessages,
      addMessage,
      updateMessage, 
      loadMessages
    }
}