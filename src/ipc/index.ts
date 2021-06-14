
"use strict";

import { IpcHandler } from "@/composables/ipcHandler";
import handlers from "./account";
import useSessionListeners from "./session";
// import useAudioListeners from "./audio";

interface IPCHandlers {
    [channel: string]: IpcHandler<any, any>;
}

const ipcHandlers: IPCHandlers = {};

const _initHandlers = () => {
    handlers.forEach((h) => {
        if (!(h.channel in ipcHandlers)) {
            ipcHandlers[h.channel] = h;
            h.handle();
        }
    });
}

export default function useIpc(): void {

    _initHandlers();

    // useAccountListeners();

    useSessionListeners();

    // useAudioListeners();

}


