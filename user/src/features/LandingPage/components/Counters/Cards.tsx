import { Box, Text } from '@chakra-ui/react';
import { CountersCardProps } from '../../types';

export const CountersCard = ({ icon, stats, title }: CountersCardProps) => {
  return (
    <Box
      display={'flex'}
      gap={4}
      background={'white'}
      borderRadius={3}
      padding={{ base: 5, '2xl': 6 }}
      width={'100%'}
    >
      <Box>{icon}</Box>
      <Box>
        <Text
          fontWeight={800}
          fontSize={{ base: 'md', '2xl': 'lg' }}
          color={'gray.900'}
        >
          {stats}
        </Text>
        <Text fontSize={{ base: 'sm', '2xl': 'md' }} color={'gray.700'}>
          {title}
        </Text>
      </Box>
    </Box>
  );
};
