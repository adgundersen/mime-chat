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

export interface AuthRequest {
    key: boolean | string;
    usr: boolean | string;
    pwd: boolean | string;
}

export interface LogoutRequest {
    logout: boolean;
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