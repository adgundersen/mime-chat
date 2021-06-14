
"use strict";

import { ipcMain, IpcMainEvent, IpcMainInvokeEvent } from "electron";
import { sendMessage } from '@/session';

// Handle messages from window/client.
function onSendMessage(_event: IpcMainEvent, payload: Message): void {
    sendMessage(payload);
}

// Login attempt, returns success or not.
function onLogin(_event: IpcMainEvent, payload: LoginPayload): void {
    console.log('hello')
}

export default function useSessionListeners(): void {
    ipcMain.removeAllListeners("client-message");
    ipcMain.on("client-message", onSendMessage);
}
