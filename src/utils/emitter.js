const EventEmitter = require('events');

class BackgroundMitt extends EventEmitter { }
const backgroundMitt = new BackgroundMitt();

const ipcEmit = (channel, payload) => 
{
    backgroundMitt.emit('ipc-renderer', {
        channel,
        payload
    });
};

module.exports.backgroundMitt = backgroundMitt;
module.exports.ipcEmit = ipcEmit;
