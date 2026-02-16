import { Box, Button, HStack, Image, Text, VStack } from '@chakra-ui/react';
import { PasswordIllustration } from '@eduPlatform/assets/images';
import { ArrowLeftPrimary } from '@eduPlatform/assets/svg';
import { AuthLayout } from '@eduPlatform/components/Elements';
import FormControl from '@eduPlatform/components/Elements/Form/FormControl';
import { FieldValues } from 'react-hook-form';
import { StepperFormProps } from '../types';
import { Link } from 'react-router-dom';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
export const SetPassword = <TFieldValues extends FieldValues>({
  control,
  buttonText,
  type,
  name,
  isLoading = false,
  onClickFunction,
  onBackClickFunction,
  hasBackButton,
  isButtonDisabled,
  captcha,
}: StepperFormProps<TFieldValues>) => {
  return (
    <>
      {name && control && (
        <AuthLayout>
          <VStack gap={4} width={'100%'} alignItems={'start'}>
            {hasBackButton && (
              <Button
                variant={'primary_light'}
                leftIcon={<ArrowLeftPrimary />}
                onClick={onBackClickFunction}
              >
                Go Back
              </Button>
            )}
            <VStack alignItems={'flex-start'} width={'100%'}>
              <HStack>
                <Text fontWeight={'bolder'} fontSize={'xl'}>
                  Set Password
                </Text>
              </HStack>
              <Text color={'gray.500'} fontSize={{ base: 'sm', lg: 'md' }}>
                Set new password for your account
              </Text>
            </VStack>

            <HStack gap={8} width={'100%'}>
              <VStack flex={1} gap={{ base: 6, lg: 8 }}>
                <VStack gap={{ base: 6, lg: 8 }} width={'100%'}>
                  <VStack gap={4} width={'100%'}>
                    <FormControl
                      name={name[0]}
                      placeholder="New Password"
                      inputControl={'password'}
                      control={control}
                      label={'New Password'}
                      hasBorder={true}
                      required={true}
                    />
                    <FormControl
                      name={name[1]}
                      placeholder="Confirm Password"
                      inputControl={'password'}
                      control={control}
                      label={'Confirm Password'}
                      hasBorder={true}
                      required={true}
                    />
                  </VStack>
                  {buttonText === 'Sign up' && captcha}
                  <Button
                    width={'100%'}
                    display={'flex'}
                    type={type}
                    isLoading={isLoading}
                    onClick={onClickFunction}
                    isDisabled={isButtonDisabled ?? false}
                  >
                    {buttonText}
                  </Button>
                </VStack>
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
            display={buttonText === 'Change Password' ? 'none' : 'flex'}
            width={'100%'}
            justifyContent={'center'}
          >
            <Text color={'gray.700'}>Already have an account?</Text>
            <Text color={'primaryColor'}>
              <Link to={ROUTES.PUBLIC.generateFullPath('LOGIN')}>Login</Link>
            </Text>
          </HStack>
        </AuthLayout>
      )}
    </>
  );
};
