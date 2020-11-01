import { computed } from "vue";
// takes in message modifier as param
export default function useMessageItemComp(m: string) {
  const textFill = computed(() => {
    switch (m) {
      case "fr":
        return "#000";
      default:
        return "#fff";
    }
  });

  const bubbleFill = computed(() => {
    switch (m) {
      case "sf":
        return "#61b4f4";
      case "ai":
        return "#585858";
      default:
        return "#fff";
    }
  });

  const startingOffset = computed(() => {
    switch (m) {
      case "sf":
        return "translate(115, 600)";
      case "ai":
        return "translate(200, 600)";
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
