
import { Tray } from 'electron';
const nativeImage = require('electron').nativeImage
import {NativeImage} from 'electron'
import path from 'path';
import { backgroundMitt } from "@/composables/useEmitter";
import { getIconState, setIconState } from "@/store";
import { CONNECTION_STATUS } from '@/session';
const fs = require('fs');
import { config } from '@/config';

let tray: Tray | null = null

const TRAY_STATUS = {
    playback: 'playback',
    recording: 'recording',
    ...CONNECTION_STATUS
}

const defaultIconPath = path.relative('src/main.ts', 'src/images/testTemplate.png');

console.log(path.join(__dirname, 'iconTemplate.png'))

const imageBuffer = fs.readFileSync('test.png');
const icon = nativeImage.createFromBuffer(imageBuffer);

backgroundMitt.on('update-icon-status', (payload: string) => {
    updateTray(payload);
});

const initIcon = (path: string): NativeImage  => {
    const icon = nativeImage.createFromPath(path);
    icon.resize({ width: 16, height: 16 });
    icon.setTemplateImage(true);
    return icon;
};

const icons = {
    default: initIcon(defaultIconPath),
};

const updateTray = (status: string) => {
    // read icon state
    const current = getIconState();
    if (current !== status) {
       setIconState(status);
       if (tray) {
           switch(status) {
               case(TRAY_STATUS.recording):
               break;
               case(TRAY_STATUS.playback):
               break;
               case(TRAY_STATUS.nominal):
               break;
               case(TRAY_STATUS.lost):
               break;
               default:
                   tray.setImage(icons.default);
       }
       }
    }
}

console.log('app path', config.configPath)
export const initTray = () => {
    try {
        // check config path for icons
        // if no icons
            // fetch
        // load from userData path
        tray = new Tray(icon);
    } catch(e) {
        console.log('Error initilizing tray', e);
    }
}

