import { Box, Text, VStack } from '@chakra-ui/react';
import { Students } from '@eduPlatform/assets/svg';

export const Badge = () => {
  const total_students = '20k+';
  return (
    <Box
      alignItems={'center'}
      display={'flex'}
      background={'secondary.500'}
      borderRadius={'md'}
      p={{ base: 3, '2xl': 5 }}
      gap={4}
      color={'white'}
    >
      <Box width={{ base: 10, '2xl': 12 }} height={{ base: 10, '2xl': 12 }}>
        <Students width={'100%'} height={'100%'} />
      </Box>
      <Text fontSize={{ base: '3xl', '2xl': '4xl' }} fontWeight={800}>
        {total_students}
      </Text>
      <VStack
        gap={0}
        fontSize={{ base: 'md', '2xl': 'lg' }}
        alignItems={'start'}
      >
        <Text>Enrolled</Text>
        <Text>Students</Text>
      </VStack>
    </Box>
  );
};
