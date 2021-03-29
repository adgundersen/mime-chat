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

export interface SessionState {
    key: string | boolean;
    newMessages: RenderMessage[];
}

export interface AuthRequest {
    key: boolean | string;
    usr: boolean | string;
    pwd: boolean | string;
}

export interface Profile {
    crimata_id: string;
    alias: string;
    initials: string;
}

export interface AuthProtocol {
    key: boolean | string;
    profile: boolean | Profile;
}

export interface LogoutRequest {
    logout: boolean;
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