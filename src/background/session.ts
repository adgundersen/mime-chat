import { backgroundMitt } from './emitter';

import { handleAuthMessage, handleStandardMessage, handleProfileMessage, handleAnnotation } from "./handlers";


// Handle messages from server.
const onServerMessage = (data: string): void => {
    const message = JSON.parse(data)

    if (message.key) {
        handleAuthMessage(message)
    }

    else if (message.content) {
        handleStandardMessage(message)
    }

    else if (message.first) {
        handleProfileMessage(message)
    }

    else {
        handleAnnotationMessage(message)
    }

};

// Handle messages from client.
const onClientMessage = (_event: IpcMainEvent, payload: any) {
    sendMessage(JSON.stringify(payload))
}

export default function agentInterface() {

    const { createSocket, sendMessage } = useWebSockets(onServerMessage)
 
    const initSession = () => {

        ipcMain.removeAllListeners()
        ipcMain.removeHandler('auth-session');

        ipcMain.handle('auth-request', onAuthRequest);
        ipcMain.on('client-message', onClientMessage);

        createSocket()
    }

    return {
        initSession
    }

}

    













// Attempt an authenticaion, either with Token or with Creds.
const onAuthRequest = async (e: any, payload: string | Creds) => {

    return new Promise((resolve, reject) => {

        console.log('Authenticating...');

        // Handle auth response from server.
        backgroundMitt.once('auth-res', (res: string) => {

            if (res == "locked") {
                reject(res);
            } else {
                console.log('Success!');
                auth = true;
                resolve(res);
            }

        });

        if (typeof payload !== "string") {
            payload = JSON.stringify(payload)
        }

        // Send token to backend
        socket.send(payload);

    });
};


const handleAuthMessage = (message: string) => {
    backgroundMitt.emit('auth-res', message);
}

const handleProfileMessage = (message: Profile) => {
    backgroundMitt.emit('ipc-renderer', {
        endpoint: 'update-profile',
        message: message
    });
}

const handleStandardMessage = (m: StandardMessage) => {

    // Create a render message object.
    const message = renderMessage(
        m.content.text, m.content.audio, m.context, m.modifier);

    // Play audio if any.
    if (message.content.audio) {
        const audioBytes = Buffer.from(m.content.audio as string, 'hex');
        m.content.audio = true;
        play(audioBytes);
    }

    backgroundMitt.emit('ipc-renderer', {
        endpoint: 'render-message',
        message: message 
    });
}

const handleAnnotationMessage = (message: Annotation) => {
    backgroundMitt.emit('ipc-renderer', {
        endpoint: 'render-message',
        message: message 
    });
}

const onMessage = (messageStr: string): void => {

    // Auth messages are strings.
    if (!auth) {
        handleAuthMessage(messageStr)
        return
    }

    const message = JSON.parse(messageStr)
    console.log("New message:")
    console.log(message)

    if (message.content) {
        handleStandardMessage(message)
    }

    else if (message.first) {
        handleProfileMessage(message)
    }

    else {
        handleAnnotationMessage(message)
    }

};

const onClientMessage = (e: any, payload: ClientMessage): void => {
    console.log('sending message');
    socket.send(JSON.stringify(payload));
}