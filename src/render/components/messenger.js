import onDrop from "./control/drop.js";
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

            window.mainApi.on("message", (update) => {

                if (update.person)
                {
                    person.value = update.person;
                    messages.value = update.messages;
                }
                else if (update.name)
                {
                    person.value = update;
                }
                else if (update.content)
                {
                    messages.value.push(update);
                }
                else
                {
                    messages.value[messages.value.length - 1].content.push(update);
                }

            });

            initScroll("messenger");
            window.mainApi.send("messenger");
        });

        Vue.onUnmounted(() => {
            messages.value = [];
        });

        return { person, messages, onDrop };
    },

    template: `
        <Settings />
        <WS />
        <Input :person="person" />

        <div id="messenger"
            @drop="onDrop($event)"
            @dragover.prevent
            @dragenter.prevent
        >
            <Message
                v-for="message in messages"
                :modifier="message.modifier"
                :content="message.content"
                :context="message.context"
                :avatar="message.avatar"
                :id="message.id"
            />
        </div> `
}

export default Messenger;
