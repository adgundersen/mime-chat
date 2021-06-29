import { ipcEmit } from "@/composables/useEmitter";

export default class Messages {

    messages: Message[];

    constructor(messages: Message[]) {
        console.log(messages);
        this.messages = messages;
        this.emit();
    }

    emit() {
        ipcEmit("init-messages", this.messages);
    }

    update(update: Update) {

        if (update.name === "add") {
            this.messages.push(update.data as Message);
            ipcEmit("add-message", update.data);
        } 

        else if (update.name === "annotate") {
            this._annotate(update.data as Annotation);
            ipcEmit("update-message", update.data);
        }

        else {
            this._delete(update.data as string);
            ipcEmit("delete-message", update.data);
        }

    }

    _annotate(annotation: Annotation) {

        for (let i in this.messages) {

            if (this.messages[i].uid == annotation.uid) {

                if (annotation.name == "content") {
                    this.messages[i].content = annotation.data as string[];
                }

                if (annotation.name == "context") {
                    this.messages[i].context = annotation.data as string;
                }

                ipcEmit("update-message", annotation);

            }

        }

    }

    _delete(uid: string) {
        for (var i = 0; i < this.messages.length; i++) {
            if (this.messages[i].uid === uid) {
                this.messages.splice(i, 1);
                break;
            }
        }
    }
    
}