

export default function useScroll(elementId: string) {

  // Update isScrolledToBottom
  const isScrolledToBottom = () => {
    const el = document.getElementById(elementId);

    if (el) {
      return el.scrollHeight - el.clientHeight <= el.scrollTop + 30;
    }

  }

  // Adjust scroll after we add content to the messenger.
  const adjustScroll = () => {
    const el = document.getElementById(elementId);

    if (el) {
      el.scrollTo({
        top: el.scrollHeight - el.clientHeight,
        behavior: 'smooth'
      });
    }

  }

  return {
    isScrolledToBottom,
    adjustScroll, 
  };
  
}