
"use strict";

import { ipcMain, IpcMainEvent } from "electron";
import { sendMessage } from '@/session';

// Handle messages from window/client.
function onSendMessage(_event: IpcMainEvent, payload: Message): void {
    sendMessage(payload);
}

export default function useSessionListeners(): void {
    ipcMain.removeAllListeners("client-message");
    ipcMain.on("client-message", onSendMessage);
}
