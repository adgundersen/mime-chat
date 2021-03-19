import { onMounted, ref, onUnmounted } from "vue";

//---Dragabble Helper Funcs--------------------------------------

// Calculate distance to nearest side.
// Could be enhanced to take into account side.


function calcSideProximity (elementX: number, winW: number) {

  // Calc right short.
  let short = winW - elementX - 40;

  // See if it's left short.
  if (elementX + 20 < winW / 2) {
    short = elementX
  }

  return short
}


function calcPositionXDrag (elementId: string, short: number, mouse: number) {
    let elementPosition = 0;
    const element = document.getElementById(elementId);

    if (element) {

      const elementRect = element.getBoundingClientRect();

      // If we are close to a side...
      if (short <= 15) {

        elementPosition = elementRect.left // no change

      } else {

        elementPosition = elementRect.left + mouse;

      }

      console.log(`leftSide: ${elementRect.left}`)

    }

    return elementPosition;
}

function calcPositionYDrag (elementId: string, short: number, mouse: number) {
    let elementPosition = 0;
    const element = document.getElementById(elementId);

    if (element) {

      const elementRect = element.getBoundingClientRect();

      if (short <= 15 && !xTouch) {

        elementPosition = elementRect.top // no change
        xTouch = true

      } else {
        elementPosition = elementRect.top + mouse;
      }

    }

    return elementPosition;
}

// Update elementX or elementY value on window resize.
function calcPositionResize (elementPosition: number, percent: number,
    short: number, win: number) {

    // Is it close to the right/left side?
    if (percent > 0.75) {
        elementPosition = win - short
    }

    // Is it not close to a side?
    if (percent < 0.75 && percent > 0.25) {
        elementPosition = win * percent
    }

    return elementPosition
}

export default function draggify(elementId: string, xStart: number, 
  yStart: number) {

    let element: HTMLElement | null;

    // Cords of inputItem.
    const elementX = ref(0);
    const elementY = ref(0);

    // Is inputItem touching the side?
    let xTouch = true;
    let yTouch = false;

    // Position of inputItem on terms of percentage of window.
    let percentX: number;
    let percentY: number;

    // How close inputItem is to closest X or Y side.
    let xShort: number;
    let yShort: number;

    // Keep track of window size;
    let winW = window.innerWidth;
    let winH = window.innerHeight;

    //---Event Handlers-----------------------------------------------

    // Update the position of inputItem on mouse dragging.
    const onMouseMove = (e: any) => {

        xShort = calcSideProximity(elementX.value, winW);
        yShort = calcSideProximity(elementY.value, winH);


        elementX.value = calcPositionXDrag(elementId, xShort, e.movementX)
        elementY.value = calcPositionYDrag(elementId, yShort, e.movementY)

    }

    // Add an event listener for dragging.
    const onMouseDown = (_e: any) => {
      window.addEventListener('mousemove', onMouseMove, true);
    }

    // Update position references when user is done moving targetEl.
    const onMouseUp = (_e: any) => {
      window.removeEventListener('mousemove', onMouseMove, true);

      // Reposition of outside window.

      // Update percentages.
      percentX = elementX.value / winW;
      percentY = elementY.value / winH;

    }

    // Update position of targetEl on windowResize.
    const onWindowResize = (_e: any) => {

      // Update window dimensions.
      winW = window.innerWidth;
      winH = window.innerHeight;

      elementX.value = calcPositionResize(elementX.value, percentX, xShort, winW);

      elementY.value = calcPositionResize(elementY.value, percentY, yShort, winH);

    }

    //---------------------------------------------------------------

    onMounted(() => {
      element = document.getElementById(elementId);

      if (element) {
        element.addEventListener('mousedown', onMouseDown, false);
      }

      window.addEventListener("mouseup", onMouseUp, false);

      // Initialize the positional references.
      percentX = elementX.value / window.innerWidth;
      percentY = elementY.value / window.innerHeight;

      xShort = calcSideProximity(elementX.value, window.innerWidth);
      yShort = calcSideProximity(elementX.value, window.innerHeight);

      // Then, we can listen for window resize.
      window.addEventListener('resize', onWindowResize, false);
    });

    // Initialize the coordinants.
    elementX.value = xStart;
    elementY.value = yStart;

    // remove event listeners on component dismount.
    onUnmounted(() => {
        window.removeEventListener('resize', onWindowResize);
        window.removeEventListener('mouseup', onMouseUp);
        if (element) element.removeEventListener('mousedown', onMouseDown);
    })

    return {
      elementX,
      elementY
    }

}
