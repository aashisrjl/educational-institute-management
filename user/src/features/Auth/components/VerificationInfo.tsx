import { Button, HStack, Image, Text, VStack } from '@chakra-ui/react';
import { Link } from 'react-router-dom';
import { AuthLayout } from '@eduPlatform/components/Elements';
import { maskedText } from '@eduPlatform/utility/maskedText';
import { EmailVerification } from '@eduPlatform/assets/images';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { useAuthStore } from '../store';

export const VerificationInfo = ({
  onClickFunction,
}: {
  onClickFunction: () => void;
}) => {
  const { email } = useAuthStore();
  const masked_email = maskedText.maskedEmail(email);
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
        <Image src={EmailVerification} width={'200px'} />
        <Text textAlign={'center'} px={{ base: 4, md: 20 }} fontSize={'sm'}>
          You need to verify OTP that was sent to your email {masked_email}. To
          do this, check your email address and enter the OTP.
        </Text>
        <Button width={{ base: '100%', md: '400px' }} onClick={onClickFunction}>
          Verify OTP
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
