



// import useAudio from "@/audio";
import { setMessages, newMessage, annotateMessage } from "./messages";
import useWebsockets from "./composables/useWebsockets";
import {config} from "@/config";

/* start and stop audio functionality */
// const { initAudio, closeAudio } = useAudio();

const isInitMessage = (object: any): object is Message[] => {
    return 'messages' in object;
};

const isNewMessage = (object: any): object is Message => {
    return 'content' in object;
};

const isAnnotation = (object: any): object is Annotation => {
    return 'uid' in object;
};

const deauthenticate = (): void => {
    console.log('deauthenticating')
};

/**
 * Controls for interfacing with the platform.
 * Takes an onMessage callback which we define below.
 */

const onMessageCallback = (payload: string) => {

    const message = JSON.parse(payload);

    if (message === "CLOSE_AUTH_FAIL") {
        deauthenticate();
    }

    else if (isInitMessage(message)) {
        setMessages(message);
    }

    else if (isNewMessage(message)) {
        newMessage(message);
    }

    else if (isAnnotation(message)) {
        annotateMessage(message);
    }

}

const connectionStatusCallback = (status: string) => {
    ipcEmit('set-connection-status', status);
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
