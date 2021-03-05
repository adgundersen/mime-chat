
// Update xShort or yShort value.
export function calcSideProximity (inputItemX: number, winW: number) {
    let short = winW - inputItemX

    if (short > winW / 2) {
        short = inputItemX
    }

    return short
}


// Update inputItemX or inputItemY value.
export function calcPosition (inputItemPosition: number, percent: number, 
    short: number, win: number) {

    // Is it close to the right/left side?
    if (percent > 0.85) { 
        inputItemPosition = win - short
    }

    // Is it not close to a side?
    if (percent < 0.85 && percent > 0.15) {
        inputItemPosition = inputItemPosition / win
    }

    return inputItemPosition
}