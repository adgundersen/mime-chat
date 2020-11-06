export interface Message {
    content: string;
    signature: string;
    outgoing: boolean;
    modifier: string;
    imgURL: string;
    id: string;
}

interface MessageTransform {
    initialTranslate: string;
    finalTranslate: string;
}

export interface MessageAnimeFunc {
    (message: SVGElement, transform: MessageTransform, scrollHeight?: number | undefined, targetList?: NodeList | undefined): void;
}

