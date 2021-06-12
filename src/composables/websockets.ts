
"use strict";

import WebSocket from 'ws';

export default function useWebSockets(onMessageCallback: (s: string) => void) {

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

    const connect = (socketUrl: string, secret: string) => {

        /* create a new socket */
        socket = new WebSocket(socketUrl)

        /* add event listeners */

        socket.on("open", () => {
            if (socket)
            socket.send(secret);
        });

        socket.on("message", (event: WebSocket.MessageEvent) => {
            onMessageCallback(event.data.toString())
        });

        socket.on("close", () => {
            return
        });

    }

    const close = () => {
        if (socket) {
            socket.close();
            socket = null;
        }
    }

    return {
        connect,
        send,
        close
    };

}
