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

import { Menu, Tray } from 'electron';
const nativeImage = require('electron').nativeImage
import path, {resolve} from 'path';

let tray = null
export default async function main() {

    // TODO: fix image paths
    // currently looking in dist-electron directory
    // should be looking in source
    console.log(resolve(__dirname, './images', 'icon.png'))
    console.log(path.join(__dirname, './images/icon.png'))
    try {
        const image = nativeImage.createFromPath(resolve(__dirname, 'images', 'icon_16x16.png'));
        const urlImage = nativeImage.createFromDataURL('https://github.com/vladimiry-playground/electron-quick-start-tray-issue/blob/master/icon.png');
            console.log(image)
            console.log(urlImage)
        tray = new Tray(resolve(__dirname, 'images', 'icon_16x16.png'))
    } catch(e) {
        console.log(e)
    }
    // const contextMenu = Menu.buildFromTemplate([
    //   { label: 'Item1', type: 'radio' },
    //   { label: 'Item2', type: 'radio' },
    //   { label: 'Item3', type: 'radio', checked: true },
    //   { label: 'Item4', type: 'radio' }
    // ])
    // tray.setToolTip('This is my application.')
    // tray.setContextMenu(contextMenu)


    /* initiate controls for frontend to use when needed */
    initIpcMain();

    /* launch browser window */
    await createWindow();

    /* try to authenticate with token */
    await accountAuth();

}
