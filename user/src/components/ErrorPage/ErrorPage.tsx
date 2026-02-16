import { Button, HStack, Image, Text, VStack } from '@chakra-ui/react';
import { ErrorIllustration } from '@eduPlatform/assets/images';
import { ROUTES } from '@eduPlatform/routes/routes.constant';

const ErrorPage = () => {
  return (
    <VStack height={'100dvh'} justifyContent={'center'}>
      <VStack gap={6}>
        <Image src={ErrorIllustration} />
        <VStack gap={4}>
          <Text fontWeight={700} fontSize={'36px'}>
            Oopsie!
          </Text>
          <HStack fontWeight={500} flexWrap={'wrap'} justifyContent={'center'}>
            <Text>Our system's having a bad day. We're </Text>
            <Text color={'primary.500'} display={'inline-block'}>
              Cheering
            </Text>
            <Text>it up!</Text>
          </HStack>
        </VStack>
        <Button onClick={() => (window.location.href = ROUTES.LANDING)}>
          Go Home
        </Button>
      </VStack>
    </VStack>
  );
};

export { ErrorPage };
