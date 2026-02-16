import { Box, Button, HStack, Image, Text, VStack } from '@chakra-ui/react';
import { PasswordIllustration } from '@eduPlatform/assets/images';
import { ArrowLeftPrimary } from '@eduPlatform/assets/svg';
import { AuthLayout } from '@eduPlatform/components/Elements';
import FormControl from '@eduPlatform/components/Elements/Form/FormControl';
import { FormProvider } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useSetPassword } from '../hooks/form/useChangePassword';
export const ChangePassword = () => {
  const {
    setPasswordMethod,
    onSetPassword,
    isPending,
    onRequestResetPassword,
  } = useSetPassword();
  const navigate = useNavigate();
  return (
    <AuthLayout>
      <VStack width={'100%'}>
        <VStack gap={4} width={'100%'} alignItems={'start'}>
          <Button
            variant={'primary_light'}
            leftIcon={<ArrowLeftPrimary />}
            py={0}
            onClick={() => navigate(-1)}
            fontSize={'sm'}
          >
            Go Back
          </Button>
          <VStack alignItems={'flex-start'} width={'100%'}>
            <Text fontWeight={'bolder'} fontSize={'xl'}>
              Set Password
            </Text>
            <Text color={'gray.500'} fontSize={{ base: 'sm', lg: 'md' }}>
              Set new password for your account
            </Text>
          </VStack>

          <HStack gap={8} width={'100%'}>
            <VStack flex={1} gap={{ base: 6, lg: 8 }}>
              <FormProvider {...setPasswordMethod}>
                <form
                  style={{ width: '100%' }}
                  onSubmit={setPasswordMethod.handleSubmit(onSetPassword)}
                >
                  <VStack gap={{ base: 6, lg: 8 }} width={'100%'}>
                    <VStack gap={4} width={'100%'}>
                      <FormControl
                        name={'old_password'}
                        placeholder="Enter Password"
                        inputControl={'password'}
                        control={setPasswordMethod.control}
                        label={'Old Password'}
                        hasBorder={true}
                        required={true}
                      />
                      <FormControl
                        name={'new_password'}
                        placeholder="Enter Password"
                        inputControl={'password'}
                        control={setPasswordMethod.control}
                        label={'New Password'}
                        hasBorder={true}
                        required={true}
                      />
                      <FormControl
                        name={'confirm_new_password'}
                        placeholder="Enter Password"
                        inputControl={'password'}
                        control={setPasswordMethod.control}
                        label={'Confirm New Password'}
                        hasBorder={true}
                        required={true}
                      />
                    </VStack>
                    <Button
                      width={'100%'}
                      display={'flex'}
                      type="submit"
                      isLoading={isPending}
                    >
                      Change Password
                    </Button>
                  </VStack>
                </form>
              </FormProvider>
            </VStack>
            <Box
              flex={1}
              display={{ base: 'none', lg: 'flex' }}
              justifyContent={'center'}
            >
              <Image src={PasswordIllustration} width={'80%'} />
            </Box>
          </HStack>
        </VStack>
        <HStack
          fontSize={'sm'}
          fontWeight={500}
          justifyContent={'center'}
          width={'100%'}
        >
          <Text
            cursor={'pointer'}
            onClick={() => {
              onRequestResetPassword();
            }}
          >
            Forgot Password?
          </Text>
        </HStack>
      </VStack>
    </AuthLayout>
  );
};
