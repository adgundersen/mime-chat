export interface Message {
    content: {
        text: string;
        audio: boolean | Buffer;
    };
    context: string;
    modifier: string;
    id: string;
}

interface MessageTransform {
    initialTranslate: string;
    finalTranslate: string;
}

export interface MessageAnimeFunc {
    (message: SVGElement, transform: MessageTransform, scrollHeight?: number | undefined, targetList?: NodeList | undefined): void;
}