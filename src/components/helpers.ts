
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

    // Is it close to a side? If so, stay fixed.
    if (percent > 0.75) { 
        inputItemPosition = win - short
    }

    // Else move relativly.
    if (percent < 0.75 && percent > 0.25) {
        inputItemPosition = win * percent
    }

    return inputItemPosition
}