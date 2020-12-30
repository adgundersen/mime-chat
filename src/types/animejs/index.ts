
interface AnimeFuncParams {
    targets: Element | HTMLElement | SVGGElement | SVGElement;
    translateY?: number;
    translateX?: number | any[] | undefined;
    transform?: string;
    easing?: string;
    duration?: number;
    offset?: number;
    begin?: () => void;
    complete?: () => void;
    stroke?: string;
    opacity?: number;
}

export default interface AnimeFunc {
    (params: AnimeFuncParams): void | undefined;
}
