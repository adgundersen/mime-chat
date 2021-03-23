import { backgroundMitt } from "./emitter";
import { renderMessage } from "@/modules/message";
import { Profile, StandardMessage, Annotation } from "@/types/message/index";
import { play } from "./audio";


export const handleAuthMessage = (message: string) => {
    backgroundMitt.emit('ipc-renderer', {
        endpoint: 'auth-response',
        message: message
    });
}

export const handleProfileMessage = (message: Profile) => {
    backgroundMitt.emit('ipc-renderer', {
        endpoint: 'update-profile',
        message: message
    });
}

export const handleStandardMessage = (m: StandardMessage) => {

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

export const handleAnnotation = (message: Annotation) => {
    backgroundMitt.emit('ipc-renderer', {
        endpoint: 'render-message',
        message: message 
    });
}