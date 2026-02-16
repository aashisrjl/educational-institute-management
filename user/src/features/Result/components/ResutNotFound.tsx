import { Image, Text, VStack } from '@chakra-ui/react';
import { Results } from '@eduPlatform/assets/images';

export const ResultNotFound = () => {
  return (
    <VStack alignSelf={'center'} width={'60%'} gap={6}>
      <Image src={Results} />
      <Text fontSize={{ base: 'xl', lg: '30px' }} fontWeight={700}>
        No results found!
      </Text>
      <Text textAlign={'center'} fontWeight={500}>
        The results are not available yet.
        {/* <Text display={'inline-block'} color={'primary.500'}>
          {'May 14, 2024'}.
        </Text> */}
      </Text>
    </VStack>
  );
};
