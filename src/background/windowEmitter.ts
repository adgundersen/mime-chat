const EventEmitter = require('events');

class WindowEmitter extends EventEmitter {}

export const windowEmitter = new WindowEmitter();

const ipcRend = (endpoint: string, message: any) => {
    win.webContents.send(endpoint, {
      message: message
    })
}
