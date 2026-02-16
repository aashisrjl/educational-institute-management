import { VStack, Text } from '@chakra-ui/react';

export const NotFound = ({ message }: { message?: string }) => {
  return (
    <VStack pt={3}>
      <Text fontSize={'sm'} color={'gray.500'}>
        {message ?? 'No data found'}
      </Text>
    </VStack>
  );
};
