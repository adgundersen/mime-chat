
// Backend emitter
//
const EventEmitter = require('events');
class BackgroundMitt extends EventEmitter { }

export const backgroundMitt = new BackgroundMitt();

export const ipcEmit = <T>(channel: string, payload: T) => {
    backgroundMitt.emit('ipc-renderer', {
        channel,
        payload
    });
};


