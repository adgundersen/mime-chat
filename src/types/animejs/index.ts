interface AnimeFuncParams {
    targets: Element | HTMLElement | SVGGElement | SVGElement;
    translateY?: number;
    transform?: string;
    easing?: string;
    duration?: number;
    offset?: number;
    begin?: () => void;
    complete?: () => void;
}

export default interface AnimeFunc {
    (params: AnimeFuncParams): void | undefined;
}
