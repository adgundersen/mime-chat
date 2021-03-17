export interface UserCreds {
    email: string;
    password: string;
}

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

export interface Annotation {
    text: string;
    context: string;
    uid: string;
}