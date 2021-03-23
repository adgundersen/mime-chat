"use strict";

import WebSocket from 'ws';
import { ipcMain } from "electron";

let socket: WebSocket;


// Run every time we want to connect to backend.
export default function useWebSockets(receiveCallback: (s: string) => any) {

    const sendMessage = (data: string) => {

        console.log("Sending message: ", data)
        
        socket.send(data)

    }

    const onOpen = (event: WebSocket.OpenEvent) => {

        console.log('Connected to Server!');

    }

    const onServerMessage = (event: WebSocket.MessageEvent) => {

        console.log('Message received: ', event);

        receiveCallback(event.data.toString())

    }

    const onClose = (event: WebSocket.CloseEvent) => {
        console.log("Socket closed normally.")
    }

    // Reconnect automatically on error.
    const onError = (event: WebSocket.ErrorEvent) => {
        console.log('WebSocket error: ', event);

        console.log("Reconnecting...")
        createSocket()
    }

    const createSocket = () => {
        socket = new WebSocket(`ws://127.0.0.1:8760`)

        // Add listeners.
        socket.addEventListener("open", onOpen)
        socket.addEventListener("message", onServerMessage)
        socket.addEventListener("close", onClose)
        socket.addEventListener("error", createSocket)

        console.log("New socket created.")
    }

    return {
        createSocket,
        sendMessage
    }

}