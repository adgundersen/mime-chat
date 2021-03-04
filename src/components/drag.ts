
// When user clicks and holds inputItem.
function onMouseDown (e: any) {
    window.addEventListener('mousemove', onMouseMove, true);
}

// When user drags inputItem.
function onMouseMove (e: any) {

    const element = document.getElementById('inputItem')

    if (element) {

        const inputItemRect = element.getBoundingClientRect()
        inputItemX.value = inputItemRect.left + e.movementX
        inputItemY.value = inputItemRect.top + e.movementY

    }
    
}

// When user lets go of inputItem.
function onMouseUp (e: any) {

}

