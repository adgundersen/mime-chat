import { ipcEmit } from "@/composables/useEmitter";

export let messages: Message[] = [];

export const setMessages = (init: {messages: Message[]}) => {
    console.log("setMessages", init);
    messages = init.messages;
    ipcEmit("init-messages", messages);
}

export const newMessage = (message: Message) => {
    console.log("newMessage", message);
    messages.push(message);
    ipcEmit("add-message", message);
}

export const annotateMessage = (annotation: Annotation) => {
    console.log("annotateMessage", annotation);

    for (let i in messages) {

        if (messages[i].uid == annotation.uid) {

            if (annotation.data.hasOwnProperty("content")) {
                const data = annotation.data as ContentData;
                messages[i].content = data.content;
            }

            if (annotation.data.hasOwnProperty("context")) {
                const data = annotation.data as ContextData;
                messages[i].context = data.context;
            }

            ipcEmit("update-message", annotation);
            break;

        }
    }
}

