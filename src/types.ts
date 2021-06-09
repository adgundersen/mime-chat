interface Message {
    text: boolean | string;
    context: boolean | string;
    audio: boolean | string;
    type: 1 | 2 | 3;
    time: number;
    uid: string;
}

interface ViewMessage extends Message {
    child: string;
    seen: boolean;
    newMessage: boolean;
}

interface WindowState {
    width: number;
    height: number;
    x: number | null;
    y: number | null;
}

interface Profile {
    crimataId: string;
    alias: string;
    initials: string;
}

interface State {
    profile: Profile | null;
    messages
}

interface LoginPayload {
    email: string;
    password: string;
}
