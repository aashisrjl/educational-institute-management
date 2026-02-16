import { Box, Button, HStack, Image, Text, VStack } from '@chakra-ui/react';
import { ForgotPasswordImage } from '@eduPlatform/assets/images';
import FormControl from '@eduPlatform/components/Elements/Form/FormControl';
import { Link } from 'react-router-dom';
import { AuthLayout } from '@eduPlatform/components/Elements';
import { useResetRequestForm } from '../hooks/form/useResetForm';
import { ForgotPasswordProps } from '../components/type';
import { ROUTES } from '@eduPlatform/routes/routes.constant';

export const ForgotPassword = ({
  onSuccessNavigation,
}: ForgotPasswordProps) => {
  const { requestResetMethod, onResetRequest } = useResetRequestForm(
    onSuccessNavigation ?? '',
  );
  return (
    <AuthLayout>
      <VStack gap={4} width={'100%'}>
        <VStack alignItems={'flex-start'} width={'100%'}>
          <Text fontWeight={'bolder'} fontSize={'xl'}>
            Forgot Password?
          </Text>
          <Text color={'gray.500'} fontSize={{ base: 'sm', lg: 'md' }}>
            Enter your email address
          </Text>
        </VStack>
        <HStack gap={8} width={'100%'}>
          <VStack flex={1} gap={{ base: 6, lg: 8 }}>
            <form
              onSubmit={requestResetMethod.handleSubmit(onResetRequest)}
              style={{ width: '100%' }}
            >
              <VStack gap={{ base: 6, lg: 8 }}>
                <VStack gap={4} width={'100%'}>
                  <FormControl
                    name="email"
                    inputControl={'input'}
                    control={requestResetMethod.control}
                    hasBorder={true}
                    label="Email"
                    required={true}
                    placeholder="Enter Email"
                  />
                </VStack>
                <Button width={'100%'} display={'flex'} type="submit">
                  Proceed
                </Button>
              </VStack>
            </form>
          </VStack>
          <Box
            flex={1}
            display={{ base: 'none', lg: 'flex' }}
            justifyContent={'center'}
          >
            <Image src={ForgotPasswordImage} width={'65%'} />
          </Box>
        </HStack>
      </VStack>
      <HStack fontSize={'sm'} fontWeight={500} alignSelf={'center'}>
        <Text color={'gray.700'}>Already have an account?</Text>
        <Text color={'primaryColor'}>
          <Link to={ROUTES.PUBLIC.generateFullPath('LOGIN')}>Login</Link>
        </Text>
      </HStack>
    </AuthLayout>
  );
};
