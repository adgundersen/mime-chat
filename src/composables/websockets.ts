
"use strict";

import WebSocket from 'ws';

export default function useWebSockets(receiveCallback: (s: string) => void, openCallback?: () => void) {

    let socket: WebSocket | null = null;

    const send = async (data: Record<string, any>): Promise<boolean> => {
        return new Promise((resolve, reject) => {
            if (socket) {
                if (socket.readyState === WebSocket.OPEN) {
                    socket.send(JSON.stringify(data));
                    resolve(true);
                }
            }
            reject(false);
        });
    }

    const onOpen = (_event: WebSocket.OpenEvent) => {
        console.log("WS:Connected to WS Server!");
        if (openCallback) openCallback();
    }

    const onServerMessage = (event: WebSocket.MessageEvent) => {
        console.log("WS:Message received: ", event.data);
        receiveCallback(event.data.toString())
    }

    const onClose = (event: WebSocket.CloseEvent) => {
        console.log("WS:Socket closed normally.")  
    }

    // Reconnect automatically on error.
    const onError = (event: WebSocket.ErrorEvent) => {
        console.log("WS:WebSocket error: ", event.message);
        console.log("Attempting reconnect in 1s.")
        setTimeout(createSocket, 1000);
    }

    const createSocket = (socketUrl: string) => {

        socket = new WebSocket(socketUrl)

        // Add listeners.
        socket.addEventListener("open", onOpen);
        socket.addEventListener("message", onServerMessage);
        socket.addEventListener("close", onClose);
        socket.addEventListener("error", onError);

    }

    const close = () => {
        if (socket) {
            socket.close();
            socket = null;
        }
    }

    const checkConnection = () => {
        return true;
    }

    return {
        createSocket,
        send,
        close,
        checkConnection
    };

}
