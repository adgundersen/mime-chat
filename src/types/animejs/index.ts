interface AnimeFuncParams {
    targets: HTMLElement | SVGGElement | SVGElement;
    transform: string;
    easing?: string;
    duration?: number;
    offset?: number;
    begin?: () => void;
    complete?: () => void;
}

export default interface AnimeFunc {
    (params: AnimeFuncParams): void | undefined;
}
