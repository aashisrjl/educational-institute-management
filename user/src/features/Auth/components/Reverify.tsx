import { Button, HStack, Image, Text, VStack } from '@chakra-ui/react';
import { NotVerified } from '@eduPlatform/assets/images';
import { Link } from 'react-router-dom';
import { AuthLayout } from '@eduPlatform/components/Elements';
import { ROUTES } from '@eduPlatform/routes/routes.constant';

export const Reverify = ({ onClick }: { onClick: () => void }) => {
  return (
    <AuthLayout>
      <VStack gap={4} width={'100%'}>
        <Text
          textAlign={'center'}
          fontSize={{ base: 'xl', lg: '30px' }}
          fontWeight={800}
        >
          Email Verification
        </Text>
        <Image src={NotVerified} width={'250px'} />
        <Text textAlign={'center'} px={{ base: 4, md: 20 }} fontSize={'sm'}>
          This email is not verified yet, please verify OTP to sent to your
          email or phone number to continue.
        </Text>
        <Button width={{ base: '100%', md: '400px' }} onClick={onClick}>
          VerifY
        </Button>
        <HStack fontSize={'sm'} fontWeight={500}>
          <Text color={'gray.700'}>Already have an account?</Text>
          <Text color={'primaryColor'}>
            <Link to={ROUTES.PUBLIC.generateFullPath('LOGIN')}>Login</Link>
          </Text>
        </HStack>
      </VStack>
    </AuthLayout>
  );
};
