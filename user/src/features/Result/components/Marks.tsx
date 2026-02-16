import { Box, Text } from '@chakra-ui/react';
import { MarksProps } from './type';

export const Marks = ({
  leftText,
  rightText,
  backgroundColor,
  textColor,
}: MarksProps) => {
  return (
    <Box
      display={'flex'}
      px={4}
      py={3}
      background={backgroundColor}
      width={'100%'}
      justifyContent={'space-between'}
      borderRadius={'4px'}
    >
      <Text color={textColor}>{leftText}</Text>
      <Text fontWeight={700}>{rightText}</Text>
    </Box>
  );
};
