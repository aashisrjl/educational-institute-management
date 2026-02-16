import { Button, HStack, Image, Text, VStack } from '@chakra-ui/react';
import { ErrorIllustration } from '@eduPlatform/assets/images';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { useNavigate } from 'react-router-dom';

export const MutlipleTab = () => {
  const navigate = useNavigate();
  return (
    <VStack height={'100dvh'} justifyContent={'center'}>
      <VStack gap={6}>
        <Image src={ErrorIllustration} />
        <VStack gap={4}>
          <Text fontWeight={700} fontSize={'36px'}>
            Oopsie!
          </Text>
          <VStack fontWeight={500} gap={0} px={10}>
            <Text textAlign={'center'}>
              It seems this page is already opened in another tab.
              Unfortunately, this page can be opened in
            </Text>
            <HStack flexWrap={'wrap'} textAlign={'center'}>
              <Text color={'primary.500'} display={'inline-block'}>
                only one tab
              </Text>
              <Text>at a time.</Text>
            </HStack>
          </VStack>
        </VStack>
        <Button onClick={() => navigate(ROUTES.LANDING)}>Go Home</Button>
      </VStack>
    </VStack>
  );
};
