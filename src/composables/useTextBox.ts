import { reactive, onMounted } from "vue";
export default function useTextBox() {
  const textArr: string[] = reactive([]);

  function createTextBox(s: string, w: number): string[] {
    // return tspan elements for text with correct size
    const wrap = (s: string, w: number) =>
      s.replace(
        new RegExp(`(?![^\\n]{1,${w}}$)([^\\n]{1,${w}})\\s`, "g"),
        "$1\n"
      );
    const textWrap = wrap(s, w).split("\n");
    return textWrap;
  }

  function adjustRect(rect: any, text: any): void {
    // must get dimensions of text box to fit bubble around
    const padding = 20;
    const bbox = text.getBBox();
    rect.setAttribute("x", bbox.x - padding);
    rect.setAttribute("y", bbox.y - padding);
    rect.setAttribute("width", bbox.width + 2 * padding);
    rect.setAttribute("height", bbox.height + 2 * padding);
  }

  return {
    textArr,
    adjustRect,
    createTextBox
  };
}
