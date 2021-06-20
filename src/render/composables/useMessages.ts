// shared
import { ref, Ref } from "vue";
import useScroll from "@/render/composables/useScroll";

export const messages: Ref<Array<Message>> = ref([]);

export const setMessages: IpcListenerCallback<Array<Message>> = (payload) => {
    messages.value = payload as Array<Message>;
}

export const addMessage: IpcListenerCallback<Message> = (payload) => {
    messages.value.push(payload as Message);
}

export const updateMessage: IpcListenerCallback<Message> = (payload) => {
    const message = payload as Message;

    let targetMessage = messages.value.filter((m: Message) => {
        return m.uid = message.uid;
    })[0];

    if (targetMessage) {
        targetMessage = message;
    }

}

export default {
    messages,
    setMessages,
    addMessage,
    updateMessage
};
