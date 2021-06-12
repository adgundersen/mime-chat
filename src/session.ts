



import useAudio from "@/audio";
import Canvas from "@/composables/convas";
import ipcEmit from "@/composables/emitter";

/* data structure of messages that's tied to the UI */
let msgrState: UIState | null = null;

/* start and stop audio functionality */
const { initAudio, closeAudio } = useAudio();

/**
 * Controls for interfacing with the platform.
 * Takes an onMessage callback which we define below.
 */
const { connect, send, close } = useWebsockets((content: any) => {

    /* if the platform fails to authenticate, we must back down */
    if (content === "auth_error") {
        deauthenticate();
        return;
    }

    /* on init, platform sends state, used to init canvas */
    if (isInitMessage(content)) {
        uiState.set(content);
    }
    
    
    else if (isAddMessage(content)) {
        uiState.add(content);
    }

    else {
        uiState.update(content);
    }

});

/* send a message to the platform */ 
export function sendMessage(message: Message) {

    /* socket send */
    send(message);

}

/* launch a new session (the main process for authenticated users) */
export function launchSession(platformKey: string, crimata_id: string) {

    /* connect to the platform */
    connect(PLATFORM_URL, platformKey);

    /* initialize the audio streams */
    initAudio();

    /* push profile to window */
    if (win)
    ipcEmit("update-auth", crimata_id);

}

export function endSession() {

    closeAudio();

    close();

}
