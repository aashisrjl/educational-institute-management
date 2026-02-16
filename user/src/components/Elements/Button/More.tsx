import { Box, Button } from '@chakra-ui/react';
import { ArrowRight, ArrowRightWhite } from '@eduPlatform/assets/svg';
import { useNavigate } from 'react-router-dom';
import { LearnMoreButtonProps } from './types';

export const LearnMoreButton = ({
  path,
  title,
  color,
  buttonProps,
}: LearnMoreButtonProps) => {
  const navigate = useNavigate();
  return (
    <Box display={'flex'}>
      <Button
        px={0}
        display={'flex'}
        variant={'ghost'}
        color={color ? color : 'gray.700'}
        gap={2}
        fontSize={'sm'}
        position={'relative'}
        fontWeight={400}
        overflow={'hidden'}
        onClick={() => (path ? navigate(path) : null)}
        cursor={'pointer'}
        {...buttonProps}
      >
        {title}
        {color ? <ArrowRightWhite /> : <ArrowRight />}
      </Button>
    </Box>
  );
};
