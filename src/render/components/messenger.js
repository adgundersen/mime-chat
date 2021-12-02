import initScroll from "./control/scroll.js";

import WS from "./ws.js";
import Input from "./input.js";
import Settings from "./settings.js";
import Message from "./message.js";

const Messenger = {

    components: {
        WS,
        Settings,
        Message,
        Input
    },

    setup()
    {
        const person = Vue.ref("");
        const messages = Vue.ref([]);

        Vue.onMounted(() => {

            window.mainApi.on("ui-init", (ui) => {
                person.value = ui.person;
                messages.value = ui.messages;
            });

            window.mainApi.on("ui-update", (message) => {

                if (message.hasOwnProperty("person"))
                {
                    person.value = message.person;
                    return;
                }

                let index = messages.value.findIndex(m => m.id===message.id);
                if (index >= 0) 
                {
                    messages.value[index] = message;
                } 
                else 
                {
                    messages.value.push(message);
                }

            });

            initScroll("messenger");
            window.mainApi.send("messenger");
        });

        Vue.onUnmounted(() => {
            messages.value = [];
        });

        return { person, messages };
    },

    template: `
        <Settings />
        <WS />
        <Input :person="person" />

        <div id="messenger">
            <Message
                v-for="message in messages"
                :modifier="message.modifier"
                :content="message.content"
                :context="message.context"
                :avatar="message.avatar"
                :audio="message.audio"
                :id="message.id"
            />
        </div> `
}

export default Messenger;

// {
//     modifier: "ai",
//     content: [
//         "This is test 2\r\n"
//     ],
//     context: "Email from adgundersen@gmail.com",
//     avatar: "./assets/mailAvatar.svg",
//     audio: null,
//     id: 0
// }