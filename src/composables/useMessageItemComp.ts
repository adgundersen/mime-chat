import { computed } from "vue";

export default function useMessageItemComp(modifier: string): string {
  const textFill = computed(() => {
    switch (modifier) {
      case "ai":
        return "#fff";
      default:
        return "#000";
    }
  });

  const bubbleFill = computed(() => {
    switch (modifier) {
      case "sf":
        return "#61b4f4";
      case "ai":
        return "#585858";
      default:
        return "#fff";
    }
  });

  const startingOffset = computed(() => {
    switch (modifier) {
      case "sf":
        return "translate(10, 600)";
      case "ai":
        return "translate(135, 600)";
      default:
        return "translate(20, 600)";
    }
  });
  return {
    textFill,
    bubbleFill,
    startingOffset
  };
}
