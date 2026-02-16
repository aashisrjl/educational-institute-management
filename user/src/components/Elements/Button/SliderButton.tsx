import { Button } from '@chakra-ui/react';

export const SliderButton = ({
  icon,
  ariaLabel,
  className,
  zIndex,
  left,
  right,
}: {
  icon: React.ReactNode;
  ariaLabel: string;
  className: string;
  left?: number | string;
  right?: number | string;
  zIndex: number;
}) => {
  return (
    <Button
      aria-label={ariaLabel}
      className={className}
      top={0}
      p={0}
      right={right}
      zIndex={zIndex}
      left={left}
      position={'absolute'}
      variant={'transparentButton'}
      _disabled={{
        display: 'none',
      }}
    >
      {icon}
    </Button>
  );
};
