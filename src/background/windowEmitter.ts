const EventEmitter = require('events');

class WindowEmitter extends EventEmitter {}

export const windowEmitter = new WindowEmitter();
