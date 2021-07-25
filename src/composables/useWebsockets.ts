
"use strict";

import WebSocket from 'ws';


const _connectionCheckTimeout = 4000;
const _reconnectTimeout = 1000;
let _connectionCheckInterval: ReturnType<typeof setTimeout>;


export default function useWebSockets(
    messageCallback: (message: string) => void,
    connectionStatusCallback: (status: string) => void,
    statusOptions?: {
       openMessage: string;
       pongMessage: string;
       closeMessage: string;
       pingErrorMessage: string;
    },
) {

    let socket: WebSocket;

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

        // avoid setting multiple interval;
        if (_connectionCheckInterval) clearInterval(_connectionCheckInterval);

        /* create a new socket */
        socket = new WebSocket(socketUrl);

        /* add event listeners */
        socket.on("open", () => {

            socket.send(JSON.stringify({key: secret}));

            connectionStatusCallback(statusOptions ? statusOptions.openMessage : "Connection Opened");

            // ping server
            _connectionCheckInterval = setInterval(() => {

                socket.ping(null, true, (e: Error) => {
                    if (e) {
                        socket.close();
                        connectionStatusCallback(statusOptions ? statusOptions.pingErrorMessage : "Connection Lost");
                        setTimeout(() => connect(socketUrl, secret), _reconnectTimeout);
                    }
                });

            }, _connectionCheckTimeout);

        });

        socket.on("message", (event: WebSocket.MessageEvent) => {
            console.log("message received", event);
            messageCallback(event.toString())
        });

        socket.on("close", (code: number, reason: string) => {
            connectionStatusCallback(statusOptions ? statusOptions.closeMessage : "Connection Closed");
            clearInterval(_connectionCheckInterval);
            if (code !== 1000 || reason !== 'session-logout') {
                setTimeout(() => {
                    connect(socketUrl, secret), _reconnectTimeout
                });
            }

        });

        socket.on("pong", () => connectionStatusCallback(statusOptions ? statusOptions.pongMessage : "Pong"));

        socket.on('error', () => {});

    }

    const close = (code: number, reason: string) => {
        if (socket) {
            socket.close(code, reason);
        }
    };

    return {
        connect,
        send,
        close
    };

}
