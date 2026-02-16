import { Flex } from '@chakra-ui/react';
import { RatingProps, Rating as ReactRating } from 'react-simple-star-rating';

interface BaseProps extends RatingProps {
  readonly: boolean;
}

// This type handles type based on 'readonly' value
// When true, handleRating isn't required else it is
type ConditionalProps =
  | (BaseProps & { readonly: true; handleRating?: never })
  | (BaseProps & { readonly: false; handleRating: (rate: number) => void });

export const Rating = ({
  readonly,
  handleRating,
  ...rest
}: ConditionalProps) => {
  return (
    <Flex alignSelf={'center'}>
      <ReactRating
        onClick={handleRating}
        SVGstyle={{ display: 'inline-block' }}
        allowFraction
        size={30}
        readonly={readonly}
        {...rest}
      />
    </Flex>
  );
};
