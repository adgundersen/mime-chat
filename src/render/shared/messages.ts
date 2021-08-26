// shared
import { ref, Ref } from "vue";

export const messages: Ref<Array<Message>> = ref([]);

export const setMessages: IpcListenerCallback<Array<Message>> = (payload) => {
    messages.value = payload;
}

export const addMessage: IpcListenerCallback<Message> = (payload) => {
    messages.value.push(payload as Message);
}

export const updateMessage: IpcListenerCallback<Annotation> = (payload) => {
    const annotation = payload as Annotation;

    for (const i in messages.value) {

        if (messages.value[i].uid == annotation.uid) {

            if (annotation.name == "content") {
                messages.value[i].content = annotation.data as Content[];
            }

            if (annotation.name == "context") {
                messages.value[i].context = annotation.data as Context;
            }

            if (annotation.name == "seen") {
                messages.value[i].seen = annotation.data as boolean;
            }

        }

    }

}

let playbackId: ReturnType<typeof setTimeout>;

export const animatePlayback: IpcListenerCallback<any> = (payload) => {
    console.log("animatePlayback");
    // clearTimeout(playbackId);

    // const context = payload as AnimationContext;

    // const el = document.getElementById(context.uid);

    // el.style.boxShadow = `0px 0px 0px 20px rgba(0,0,0,${payload.fft})`;

    // /* box shadow will return to 0 in 300ms if no more playback is done */
    // playbackId = setTimeout(() => {
    //     el.style.boxShadow = `0px 0px 0px 20px rgba(0,0,0,0)`;
    // }, 300);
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

export const resetMessages = () => {
    messages.value = [];
}

export default {
    messages,
    setMessages,
    addMessage,
    updateMessage,
    animatePlayback
};
