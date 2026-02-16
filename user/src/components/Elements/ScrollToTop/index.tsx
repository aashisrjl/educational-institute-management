import { useEffect } from 'react';

export const ScrollToTop = ({
  state,
  toPosition,
}: {
  state?: unknown;
  toPosition?: string;
}) => {
  useEffect(() => {
    if (toPosition) {
      const element = document.getElementById(toPosition);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    }
  }, [state, toPosition]);
  return <></>;
};
