
"use strict";

import * as handlers from "./handlers";
import * as listeners from "./listeners";

const ipcHandlers: IPCHandlers = {};
const ipcListeners: IPCListeners = {};

const _initHandlers = (): void => {
    for (const [key, handler] of Object.entries(handlers)) {
      if (!(key in ipcHandlers)) {
          ipcHandlers[key] = handler;
          handler.handle();
      }
    }
};

const _initListeners = (): void => {
    for (const [key, listener] of Object.entries(listeners)) {
      if (!(key in ipcListeners)) {
          ipcListeners[key] = listener;
          listener.listen();
      }
    }
};

export default function initIpcMain(): void {
    _initHandlers();
    _initListeners();
}


