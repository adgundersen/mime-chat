

export default function useScroll(element: string) {

  let isScrolledToBottom: boolean;
  const view = document.getElementById(element)

  // Update isScrolledToBottom
  const updateScrollRef = () => {
    if (view) isScrolledToBottom = view.scrollHeight - view.clientHeight <= view.scrollTop + 1;
    return isScrolledToBottom;
  }

  // Adjust scroll after we add content to the messenger.
  const adjustScroll = () => {
    if (view) {
      view.scrollTo({
        top: view.scrollHeight - view.clientHeight,
        behavior: 'smooth'
      });
    }
  }

  return {
    updateScrollRef,
    adjustScroll, 
  };
  
}