export interface Message {
    content: string;
    avatar: string;
    context: string;
    subContext: string;
    modifier: string;
    id: string;
    time: string;
}

interface MessageTransform {
    initialTranslate: string;
    finalTranslate: string;
}

export interface MessageAnimeFunc {
    (message: SVGElement, transform: MessageTransform, scrollHeight?: number | undefined, targetList?: NodeList | undefined): void;
}