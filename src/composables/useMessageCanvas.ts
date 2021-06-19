


export default class Canvas {

    messages: Message[];

    /* seed canvas with messages on init */
    constructor(messages: Message[]) {
        this.messages = messages;
        ipcEmit("seed-view", this.messages);
    }

    /* add a new message to the canvas */
    add(message: Message) {
        this.messages.push(message);
        ipcEmit("update-view", message);
    }

    /* update an existing message */
    update(message: Message) {

        /* get the target message */
        let target_message = this.messages.filter((m: Message) => {
            return m.uid = message.uid;
        })[0];

        /* replace the target message */
        if (target_message) {
            target_message = message;
            ipcEmit("update-view", message);
        }

    }

}
