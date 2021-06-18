
"use strict";

import WebSocket from 'ws';


const _connectionCheckTimeout = 4000;
const _reconnectTimeout = 1000;
let _connectionCheckInterval: ReturnType<typeof setTimeout>;


export default function useWebSockets(
    messageCallback: (message: string) => void,
    connectionStatusCallback: (alive: boolean) => void,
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

            // ping server
            _connectionCheckInterval = setInterval(() => {

                socket.ping(null, true, (e: Error) => {
                    if (e) {
                        socket.close();
                        connectionStatusCallback(false);
                        setTimeout(() => connect(socketUrl, secret), _reconnectTimeout);
                    }
                });

            }, _connectionCheckTimeout);

        });

        socket.on("message", (event: WebSocket.MessageEvent) => {
            console.log("message received", event.data);
            messageCallback(event.toString())
        });

        socket.on("close", (event: WebSocket.CloseEvent) => {
            connectionStatusCallback(false);
            clearInterval(_connectionCheckInterval);
            if (!event.wasClean) {
                setTimeout(() => connect(socketUrl, secret), _reconnectTimeout);
            }

        });

        socket.on("pong", () => connectionStatusCallback(true));

    }

    const close = () => {
        if (socket) {
            socket.close();
        }
    }

    return {
        connect,
        send,
        close
    };

}
