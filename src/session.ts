



// import useAudio from "@/audio";
import ipcEmit from "@/composables/useEmitter";
import useWebsockets from "./composables/useWebsockets";
import {config} from "@/config";

/* data structure of messages that's tied to the UI */
const uiState: any | null = null;

/* start and stop audio functionality */
// const { initAudio, closeAudio } = useAudio();

const isInitMessage = (message: any): boolean => {
    console.log(message)
    return true;
};

const deauthenticate = (): void => {
    console.log('deauthenticating')
};

const isAddMessage = (message: any): boolean => {
    console.log(message)
    return true;
};

/**
 * Controls for interfacing with the platform.
 * Takes an onMessage callback which we define below.
 */


const onMessageCallback = (message: string) => {

    const content  = JSON.parse(message);

    /* if the platform fails to authenticate, we must back down */
    if (content === "CLOSE_AUTH_FAIL") {
        deauthenticate();
        return;
    }

    /* on init, platform sends state, used to init canvas */
    if (isInitMessage(content)) {
        // uiState.set(content);
    }


    else if (isAddMessage(content)) {
        // uiState.add(content);
    }

    else {
        // uiState.update(content);
    }
}

const onConnectionStatusCallback = (alive: boolean) => {

    // console.log('[Session]: Connection Alive: ', alive);
    // ipcEmit('connection-state', alive);
}

const { connect, send, close } = useWebsockets(onMessageCallback, onConnectionStatusCallback);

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
