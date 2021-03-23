"use strict";

import { createWindow } from './window';
import agentInterface from './session';
import { initAudioIO } from './audio';

/*
 * The main function will be run after electron app is ready.
 */
export async function main() {

    const { initSession } = agentInterface()

    // create main window.
    await createWindow();

    // Instantiate socket session with crimata-platorm.
    initSession();

    // Begin audio stream.
    initAudioIO();

}
