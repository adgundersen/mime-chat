



// import useAudio from "@/audio";
import { ipcEmit } from "@/composables/useEmitter";
import useWebsockets from "./composables/useWebsockets";
import {config} from "@/config";

/* data structure of messages that's tied to the UI */
const uiState: any | null = null;

/* start and stop audio functionality */
// const { initAudio, closeAudio } = useAudio();

const isInitMessage = (message: any): boolean => {
    return true;
};

const deauthenticate = (): void => {
    console.log('deauthenticating')
};

const isAddMessage = (message: any): boolean => {
    return true;
};

/**
 * Controls for interfacing with the platform.
 * Takes an onMessage callback which we define below.
 */


const onMessageCallback = (payload: string) => {

    const message  = JSON.parse(payload);

    /* if the platform fails to authenticate, we must back down */
    if (message === "CLOSE_AUTH_FAIL") {
        deauthenticate();
        return;
    }

    ipcEmit("add-message", message)
    return

    /* on init, platform sends state, used to init canvas */
    // if (isInitMessage(message)) {
    //     ipcEmit("init-messages", message)
    // }


    // else if (isAddMessage(message)) {
    //     ipcEmit("add-messages", message)
    // }

    // else {
    //     ipcEmit("update-messages", message)
    // }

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
