export const scrollHorizontally = ({
  direction,
  setAtLeft,
  setAtRight,
  scrollRef,
}: {
  direction: 'left' | 'right';
  setAtLeft: React.Dispatch<React.SetStateAction<boolean>>;
  setAtRight: React.Dispatch<React.SetStateAction<boolean>>;
  scrollRef: React.MutableRefObject<HTMLDivElement | null>;
}) => {
  const element = scrollRef.current;
  if (element) {
    const { clientWidth, scrollLeft, scrollWidth } = element;
    const scrollAmount = clientWidth;
    element.scrollBy({
      left: direction === 'right' ? scrollAmount : -scrollAmount,
      behavior: 'smooth',
    });
    if (direction === 'right') {
      const newScrollLeft = scrollLeft + scrollAmount;
      setAtLeft(false);
      setAtRight(newScrollLeft + clientWidth >= scrollWidth);
    }
    if (direction === 'left') {
      const newScrollLeft = scrollLeft - scrollAmount;
      setAtRight(false);
      setAtLeft(newScrollLeft <= 0);
    }
  }
};
