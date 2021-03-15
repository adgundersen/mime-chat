import { onMounted, ref, onUnmounted, watch } from "vue";

//---Dragabble Helper Funcs--------------------------------------

// Update xShort or yShort value.
function calcSideProximity (elementX: number, winW: number) {
    let short = winW - elementX

    if (short > winW / 2) {
        short = elementX
    }

    return short
}

// Update elementX or elementY value.
function calcPosition (elementPosition: number, percent: number,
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

export default function draggify(input: { elementId: string }) {

    let element: HTMLElement | null;

    // Cords of target element.
    const position = ref({
      x: 0,
      y: 0
    });

    const isDragging = ref(false);

    // Position of inputItem on terms of percentage of window.
    let percentX: number;
    let percentY: number;

    // How close inputItem is to closest X or Y side.
    let xShort: number;
    let yShort: number;

    //---Event Handlers-----------------------------------------------

    // Update the position of inputItem on mouse dragging.
    const onMouseMove = (e: any) => {
      isDragging.value = true;
      element = document.getElementById(input.elementId);

      if (element) {
        element.classList.add("dragging");
        const inputItemRect = element.getBoundingClientRect();
        position.value.x = inputItemRect.left + e.movementX;
        position.value.y = inputItemRect.top + e.movementY;
      }

    }

    // Add an event listener for dragging.
    const onMouseDown = (e: any) => {
      window.addEventListener('mousemove', onMouseMove, true);      
    }

    // Update position references when user is done moving targetEl.
    const onMouseUp = (e: any) => {
      isDragging.value = false;
      if (element) element.classList.remove("dragging")
      window.removeEventListener('mousemove', onMouseMove, true);

      const winW = window.innerWidth;
      const winH = window.innerHeight;

      xShort = calcSideProximity(position.value.x, winW);
      yShort = calcSideProximity(position.value.y, winH);

      percentX = position.value.x / winW;
      percentY = position.value.y / winH;

    }

    // Update position of targetEl on windowResize.
    const onWindowResize = (_e: any) => {
      const winW = window.innerWidth;
      const winH = window.innerHeight;

      position.value.x = calcPosition(position.value.x, percentX, xShort, winW);
      position.value.y = calcPosition(position.value.y, percentY, yShort, winH);

    }

    //---------------------------------------------------------------

    onMounted(() => {
      element = document.getElementById(input.elementId);

      if (element) {
        element.addEventListener('mousedown', onMouseDown, true);
      }

      window.addEventListener("mouseup", onMouseUp, false);

      // Initialize the positional references.
      percentX = position.value.x / window.innerWidth;
      percentY = position.value.y / window.innerHeight;

      xShort = calcSideProximity(position.value.x, window.innerWidth);
      yShort = calcSideProximity(position.value.x, window.innerHeight);

      // Then, we can listen for window resize.
      window.addEventListener('resize', onWindowResize, false);
    });

    // Initialize the coordinants.
    position.value.x = 20;
    position.value.y = 200 - 38 - 20;

    // remove event listeners on component dismount.
    onUnmounted(() => {
        window.removeEventListener('resize', onWindowResize);
        window.removeEventListener('mouseup', onMouseUp);
        if (element) element.removeEventListener('mousedown', onMouseDown);
    })

    return {
      position,
      isDragging
    }

}
