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

interface LoginPayload {
    email: string;
    password: string;
}
