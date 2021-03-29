import fs from 'fs';
import { backgroundMitt } from "@/modules/emitter";
import { SessionState } from "@/types/message"; 


export const ipcEmit = (channel: string, payload: any) => {
    backgroundMitt.emit('ipc-renderer', {
        endpoint: channel,
        message: payload
    });
}

export const loadState = (fileName: string): SessionState => {
    let state: SessionState;

    try {
        state = JSON.parse(fs.readFileSync(fileName).toString());
    } 

    catch (error) {
        state = {
            key: false,
            newMessages: []
        }
    }

    return state
    
} 

export const saveState = (fileName: string, state: SessionState) => {
    fs.writeFile(fileName, JSON.stringify(state), (err) => {
        if (err) {
            console.log("Error when saving state.")
        }      
    });
}