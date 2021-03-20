import { onMounted, ref, onUnmounted } from "vue";

//---Dragabble Helper Funcs--------------------------------------

// Calculate distance to nearest side.
function calcSideProximity (elementX: number, winW: number) {

  // Calc right short.
  let short = winW - elementX - 40;

  // See if it's left short.
  if (elementX + 20 < winW / 2) {
    short = elementX
  }

  return short
}

// Update elementX or elementY value on window resize
function calcPosition (elementPosition: number, percent: number,
    short: number, win: number) {

    // Is it close to the right/bottom side?
    if (percent > 0.75) {
        elementPosition = win - short - 40;
    }

    // Is it not close to a side?
    if (percent < 0.75 && percent > 0.25) {
        elementPosition = win * percent
    }

    return elementPosition
}

export default function draggify(elementId: string, xStart: number, 
  yStart: number, margin: number) {

    let element: HTMLElement | null;

    // Cords of inputItem.
    const elementX = ref(0);
    const elementY = ref(0);

    // Position of inputItem on terms of percentage of window.
    let percentX: number;
    let percentY: number;

    // How close inputItem is to closest X or Y side.
    let xShort: number;
    let yShort: number;

    // Keep track of window size;
    let winW = window.innerWidth;
    let winH = window.innerHeight;

    //---Reposition Anime-----------------------------------------------

    // Move element to target smoothly.
    const repositionAnime = (xChange: number, yChange: number) => {
        const xStep = xChange / 6000;
        const yStep = yChange / 6000;

        for (let i = 1; i <= 6000; i++) {

          setTimeout(() => {
            elementX.value += xStep;
            elementY.value += yStep;
          }, 16) // 60fps

        }
    }

    //---Event Handlers-----------------------------------------------

    // Update the position of inputItem on mouse dragging.
    const onMouseMove = (e: any) => {
      e.preventDefault()
      element = document.getElementById(elementId);

      if (element) {
        const inputItemRect = element.getBoundingClientRect();
        elementX.value = inputItemRect.left + e.movementX;
        elementY.value = inputItemRect.top + e.movementY;
      }

    }

    // Add an event listener for dragging.
    const onMouseDown = (_e: any) => {
      _e.preventDefault()
      window.addEventListener('mousemove', onMouseMove, true);
    }

    // Update position references when user is done moving targetEl.
    const onMouseUp = (_e: any) => {
      window.removeEventListener('mousemove', onMouseMove, true);

      // See if and calculate reposition.
      let x = 0; // vector change
      let y = 0;

      if (elementX.value < 0) {
        x = (elementX.value - margin)*-1
      }

      if (elementX.value > winW - 40) {
        const b = winW - 40 - margin;
        x = (elementX.value - b)*-1
      }

      // Reposition y
      if (elementY.value < 0) {
        y = (elementY.value - margin)*-1
      }

      if (elementY.value > winH - 40) {
        const d = winH - 40 - margin;
        y = (elementY.value - d)*-1
      }

      // Reposition if needed.
      if (x !== 0 || y !== 0) repositionAnime(x, y);

      xShort = calcSideProximity(elementX.value, winW);
      yShort = calcSideProximity(elementY.value, winH);

      // Update percentages.
      percentX = elementX.value / winW;
      percentY = elementY.value / winH;

      // Save position.
      const position = {
        x: elementX.value,
        y: elementY.value
      }
      window.localStorage.setItem("inputItem_position", JSON.stringify(position));
    }

    // Update position of targetEl on windowResize.
    const onWindowResize = (_e: any) => {

      // Update window dimensions.
      winW = window.innerWidth;
      winH = window.innerHeight;

      elementX.value = calcPosition(elementX.value, percentX, xShort, winW);
      elementY.value = calcPosition(elementY.value, percentY, yShort, winH);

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

    // Try loading initPosition, otherwise set default values
    let initPosition: any;
    const rawData = window.localStorage.getItem("inputItem_position")

    if (rawData) {
      initPosition = JSON.parse(rawData)
    } else {
      initPosition = {x: xStart, y: yStart}
    }

    elementX.value = initPosition.x;
    elementY.value = initPosition.y;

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
