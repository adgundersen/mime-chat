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

export interface Creds {
    email: string;
    password: string;
}

// Possible messages from server:

export interface Profile {
    crimata_id: string;
    title: string;
    first: string;
    middle: string;
    last: string;
    suffix: string | number;
    nickname: string;
    full: string;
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