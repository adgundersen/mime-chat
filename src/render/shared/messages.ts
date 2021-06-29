// shared
import { ref, Ref } from "vue";
import useScroll from "@/render/composables/useScroll";

const { isScrolledToBottom, adjustScroll } = useScroll("messenger");

export const messages: Ref<Array<Message>> = ref([]);

export const setMessages: IpcListenerCallback<Array<Message>> = (payload) => {
    messages.value = payload as Array<Message>;
    setTimeout(() => {
        adjustScroll();
    }, 1000);
}

export const addMessage: IpcListenerCallback<Message> = (payload) => {
    const bottom = isScrolledToBottom();
    messages.value.push(payload as Message);
    if (bottom) {
        setTimeout(() => {
            adjustScroll();
        }, 10);
    }
}

export const updateMessage: IpcListenerCallback<Annotation> = (payload) => {
    const annotation = payload as Annotation;

    for (const i in messages.value) {

        if (messages.value[i].uid == annotation.uid) {

            if (annotation.name == "content") {
                messages.value[i].content = annotation.data as string[];
            }

            if (annotation.name == "context") {
                messages.value[i].context = annotation.data as string;
            }

        }

    }

}

export const deleteMessage: IpcListenerCallback<string> = (payload) => {
    const uid = payload as string;

    for (let i = 0; i < messages.value.length; i++) {
        if (messages.value[i].uid === uid) {
            messages.value.splice(i, 1);
            break;
        }
    }

}


// setTimeout(() => {

//     console.log("updating message");

//     updateMessage({
//         content: ["show contacts", "msg"],
//         context: "show contacts",
//         uid: "ee2819a3-1125-4881-9942-ca5b3d0ad502"
//     });



// }, 2000);
