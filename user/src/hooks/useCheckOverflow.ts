export const useCheckOverflow = ({
  setAtLeft,
  setAtRight,
  scrollRef,
}: {
  setAtLeft: React.Dispatch<React.SetStateAction<boolean>>;
  setAtRight: React.Dispatch<React.SetStateAction<boolean>>;
  scrollRef: React.MutableRefObject<HTMLDivElement | null>;
}) => {
  return () => {
    const element = scrollRef.current;
    if (element) {
      const { clientWidth, scrollWidth } = element;
      if (scrollWidth <= clientWidth) {
        setAtLeft(true);
        setAtRight(true);
      } else {
        setAtRight(false);
        setAtLeft(true);
      }
    }
  };
};
