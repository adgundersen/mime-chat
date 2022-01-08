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
        const messages = Vue.ref([{
            modifier: "ai",
            content: [{
                category: "text/html",
                text: `<div class="mail">
                           <h4>About HTML Parser</h4>
                           <p>Return the text of the most recently opened start tag. This should not normally be needed for structured processing, but may be useful in dealing with HTML “as deployed” or for re-generating input with minimal changes (whitespace between attributes can be preserved, etc.).</p>
                       </div>`,
                blob: null
            }],
            context: "Email from David Spade",
            avatar: null,
            id: 0
        }]);

        const onDrop = async (e) => {
            const file = e.dataTransfer.items[0].getAsFile();

            const buffer = await file.arrayBuffer();
            const b64String = await window.mainApi.invoke("encode", buffer);

            window.mainApi.send("message", {
                category: file.type,
                text: file.name,
                blob: b64String
            });
        }

        Vue.onMounted(() => {

            window.mainApi.on("message", (message) => {
                if (message.person)
                {
                    person.value = message.person;
                    messages.value = message.messages;
                }
                else if (message.name) 
                {
                    person.value = message;
                }
                else if (message.content)
                {
                    messages.value.push(message);
                }
                else
                {
                    messages.value[messages.value.length - 1].content.push(message);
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
