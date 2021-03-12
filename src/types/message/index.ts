export interface UserCreds {
    email: string;
    password: string;
}

export interface RenderMessage {
    content: {
        text: string;
        audio: boolean | string;
    };
    context: string;
    modifier: string;
    time: number;
    uid: string;
    isChild: boolean;
}

export interface ClientMessage {
    text: string;
    audio: boolean | string;
    uid: string;
}

export interface Annotation {
    text: string;
    context: string;
    uid: string;
}