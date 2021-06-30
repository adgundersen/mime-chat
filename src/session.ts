



// import useAudio from "@/audio";
import Messages from "./messages";
import { getProfile } from "./store";
import useWebsockets from "./composables/useWebsockets";
import {config} from "@/config";
import { ipcEmit } from "@/composables/useEmitter";

/* start and stop audio functionality */
// const { initAudio, closeAudio } = useAudio();

let messages: Messages;


const onMessageCallback = (payload: string) => {

    const message = JSON.parse(payload);

    if (message === "CLOSE_AUTH_FAIL") {
        console.log("deauthenticating");
    }

    else if (message.header === "init") {
        messages = new Messages(message.body);
    }

    else {
        if (messages) {
            messages.update(message.body);
        }
    }

}

const connectionStatusCallback = (status: string) => {
    ipcEmit('set-connection-status', status);
}


export const updateAppState = (): void => {
    const profile = getProfile();

    ipcEmit("set-profile", profile);

    if (messages)
    messages.emit();

}

const statusOptions = {
   openMessage: "Connected",
   pongMessage: "Nominal",
   closeMessage: "Reconnecting",
   pingErrorMessage: "Connection Lost",
}

const { connect, send, close } = useWebsockets(
    onMessageCallback,
    connectionStatusCallback,
    statusOptions
);

/* send a message to the platform */
export function sendMessage<Message>(message: Message): void {

    /* socket send */
    send(message);

}


/* launch a new session (the main process for authenticated users) */
export function launchSession(platformKey: string) {

    /* connect to the platform */
    connect(config.PLATFORM_URL, platformKey);

    /* initialize the audio streams */
    // initAudio();

}


export function endSession() {

    // closeAudio();

    close();

}
