/* eslint-disable */
const EventEmitter = require('events');

class BackgroundMitt extends EventEmitter { }

export const backgroundMitt = new BackgroundMitt();
