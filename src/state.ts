const Store = require('electron-store');

/* simple data persistance */
const store = new Store;

/* state of the session (e.g. profile and messages for now) */
let state: State | null = null;

/* load saved state in electron store for given user */
export function loadState(profile: Profile) {
    state = store.get("state", null);
}

/* add a message to state.messages */
export function addMessage(message: Message) {
    if (state) {
        state.messages.push(message);
        saveState();
    }
}

export function saveState() {
    store.set("state", state);
}

export function emitState() {
    emit("update-state", state);
}

