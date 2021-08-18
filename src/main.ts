/**
 * Where the background logic really begins, gets called by app.onReady().
 *
 * Handles authentication. If profile is set, we launch a session, which consis
 * of opening a connection with the platform, initializing the audio streams.
 *
 * The session is primarily an interface between the frontend and the platform,
 * relaying messages from one to the other.
 *
 */

import initIpcMain from "@/ipc/index";
import  { accountAuth } from "./account";
import createWindow from "./window";
import { initTray } from './tray';

const nodeAbi = require('node-abi');


export default async function main() {

    console.log('node abi', nodeAbi.getAbi('14.17.0', 'node'));
    console.log('electron abi', nodeAbi.getAbi('11.4.10', 'electron'));


    /* initiate render process event listeners & handlers */
    initIpcMain();

    /* initiate tray icon in default state */
    initTray();

    /* launch browser window */
    await createWindow();

    /* try to authenticate with token */
    accountAuth();

}
