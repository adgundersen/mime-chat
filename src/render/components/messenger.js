import onDrop from "./control/drop.js";
import adjustScroll from "./control/scroll.js";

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

            window.mainApi.on("update", (update) => {

                if (update.name)
                {
                    person.value = update;
                }
                else if (typeof update == Array)
                {
                    messages.value.push(...update);
                }
                else if (message.content)
                {
                    messages.value.push(update);
                }
                else if (update.new)
                {
                    messages.value.at(-1)[update.new] = update.val;
                }

            });

            window.mainApi.send("message", "win");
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
