
"use strict";

import WebSocket from 'ws';


const _connectionCheckTimeout = 4000;
const _reconnectTimeout = 1000;
let _connectionCheckInterval: ReturnType<typeof setTimeout>;

/* ws-status key:
 * 0 - onMessage (connected)
 * 1 - pongMessage (nominal)
 * 2 - closeMessage (reconnecting)
 * 3 - pingErrorMessage (connection lost)
 */

export default function useWebSockets(emit: (eventName: string | symbol, [...args]: any) => boolean)
{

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

            emit("ws-status", 0);

            // ping server
            _connectionCheckInterval = setInterval(() => {

                socket.ping(null, true, (e: Error) => {
                    if (e) {
                        socket.close();
                        emit("ws-status", 3);
                        setTimeout(() => connect(socketUrl, secret), _reconnectTimeout);
                    }
                });

            }, _connectionCheckTimeout);

        });

        socket.on("message", (event: WebSocket.MessageEvent) => {
            console.log("message received", event);
            emit("ws-message", event.toString());
        });

        socket.on("close", (code: number, reason: string) => {
            emit("ws-status", 2);
            clearInterval(_connectionCheckInterval);
            if (code !== 1000 || reason !== 'session-logout') {
                setTimeout(() => {
                    connect(socketUrl, secret), _reconnectTimeout
                });
            }

        });

        socket.on("pong", () => emit("ws-status", 1));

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
