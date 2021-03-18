export interface RenderMessage {
    content: {
        text: boolean | string;
        audio: boolean | string;
    };
    context: string;
    modifier: string;
    time: number;
    uid: string;
    isChild: string;
}

export interface ClientMessage {
    text: string;
    audio: boolean | string;
    uid: string;
}

// Possible messages from server:

export interface AuthMessage {
    key: string;
}

export interface Profile {
    first: string;
    last: string;
}

export interface Annotation {
    text: string;
    context: string;
    uid: string;
}

export interface StandardMessage {
    content: {
        text: boolean | string;
        audio: boolean | string;
    };
    context: string;
    modifier: string;
}