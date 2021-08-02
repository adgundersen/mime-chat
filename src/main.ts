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

// Short cut functionality dependencies
import { globalShortcut } from 'electron'
const nodeAbi = require('node-abi')
// const ioHook = require('iohook');
// import ioHook from '../node_modules/iohook/builds/electron-v80-darwin-x64/build/Release/iohook.node'
// import ioHook from 'iohook'

// TODO: load from store
const recordShortcut = 'CommandOrControl+S';

export default async function main() {

    // need to get abi for iohook keyboard event listener
    console.log('node abi', nodeAbi.getAbi('7.2.0', 'node'))
    // '51'
    console.log('electron abi', nodeAbi.getAbi('1.4.10', 'electron'))

    // listen for keyup event
    // ioHook.on('keyup', (event: any) => {
    //   // emit pause recording
    //   // send audio message
    //   console.log('KEYUP')
    //   console.log(event);
    // });

    // start keyup hook; pass true for DEBUG mode.
    // ioHook.start(true);

    globalShortcut.register(recordShortcut, () => {
        // emit begin recording
        console.log('begin recording.')
    });



    /* initiate controls for frontend to use when needed */
    initIpcMain();

    /* launch browser window */
    await createWindow();

    /* try to authenticate with token */
    await accountAuth();

}
