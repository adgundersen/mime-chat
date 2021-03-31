/* eslint-disable */

import { Emitter } from "mitt";

// Backend emitter

type Mitt = Emitter;

const EventEmitter = require('events');

class BackgroundMitt extends EventEmitter { }

export const backgroundMitt = new BackgroundMitt();
