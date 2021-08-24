import fs from 'fs'
import path from 'path'
import { Tray } from 'electron';
import { backgroundMitt } from "@/composables/useEmitter";

let tray: Tray;
const ICON_PATH = "./build/tray";

/* Current state of recording, playback, and ws connection */
const state = {
    recording: false,
    playback: false,
    disconnect: false // whether we're experiencing connection issues
}

export function updateTray(attribute: "recording" | "playback" | "disconnect", newState: boolean) {

    state[attribute] = newState;

    // convert boolean to number
    const bi = (b: boolean) => b ? 1 : 0;

    // Make sure we have the icon we're looking for.
    tray.setImage(
        ICON_PATH +
        `${bi(state.recording)}${bi(state.playback)}${bi(state.disconnect)}` + 
        ".png"
    );

}

export function initTray(): void {
    tray = new Tray(ICON_PATH + "000.png");
}