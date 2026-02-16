import { Box, Button, HStack, Image, Text, VStack } from '@chakra-ui/react';
import { OTPIllustration } from '@eduPlatform/assets/images';
import { ArrowLeftPrimary } from '@eduPlatform/assets/svg';
import { AuthLayout } from '@eduPlatform/components/Elements';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { Control, FieldValues } from 'react-hook-form';
import { To, useLocation, useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { useOTPForm } from '../hooks/form/useOTPForm';
import otpSchema from '../schema/otp';
import { resetPasswordSchema } from '../schema/reset_password';
import { useAuthStore } from '../store';
import { StepperFormProps } from '../types';
import { OTPVerification } from './OTPVerification';

export const Verification = <TFieldValues extends FieldValues>({
  name,
  verifyType,
  control,
  onClickFunction,
}: StepperFormProps<TFieldValues>) => {
  const { otpMethod, onSubmitOTP, isSendOTPPending } = useOTPForm();

  const pathname = useLocation().pathname.split('/')[1];

  const fieldName = name
    ? (name[0] as keyof z.infer<typeof resetPasswordSchema>)
    : ('otp' as keyof z.infer<typeof resetPasswordSchema>);
  const reset_password = verifyType === 'reset-password';
  const navigate = useNavigate();
  const { clearStates } = useAuthStore();

  const onNavigateFunction = (path: To) => {
    clearStates();
    navigate(path);
  };
  return (
    <AuthLayout>
      <VStack gap={4} width={'100%'}>
        <HStack gap={8} justifyContent={'start'} width={'100%'}>
          <VStack
            alignItems={'flex-start'}
            width={{ lg: '50%' }}
            alignSelf={'flex-start'}
          >
            {reset_password && (
              <Button
                variant={'primary_light'}
                leftIcon={<ArrowLeftPrimary />}
                onClick={() => onNavigateFunction(-1 as To)}
              >
                Go Back
              </Button>
            )}
            <Text fontWeight={'bolder'} fontSize={'xl'}>
              Enter OTP
            </Text>
            {!reset_password && (
              <Text color={'gray.500'} fontSize={{ base: 'sm', lg: 'md' }}>
                Please enter the OTP sent to your registered email / phone
                number to complete your verification.
              </Text>
            )}
            {reset_password && (
              <Text color={'gray.500'} fontSize={{ base: 'sm', lg: 'md' }}>
                Please enter the OTP sent to your registered email.
              </Text>
            )}
          </VStack>
        </HStack>

        <HStack gap={8} width={'100%'}>
          <VStack flex={1} gap={{ base: 6, lg: 8 }}>
            {reset_password && control ? (
              <OTPVerification<z.infer<typeof resetPasswordSchema>>
                type="button"
                control={
                  control as unknown as Control<
                    z.infer<typeof resetPasswordSchema>,
                    unknown
                  >
                }
                verifyType="reset-password"
                name={fieldName}
                onClickFunction={onClickFunction}
              />
            ) : (
              <form
                onSubmit={otpMethod.handleSubmit(onSubmitOTP)}
                style={{ width: '100%' }}
              >
                <OTPVerification<z.infer<typeof otpSchema>>
                  control={otpMethod.control}
                  isLoading={isSendOTPPending}
                  type="submit"
                  name={'otp'}
                />
              </form>
            )}
          </VStack>
          <Box
            flex={1}
            display={{ base: 'none', lg: 'flex' }}
            justifyContent={'center'}
          >
            <Image src={OTPIllustration} width={'80%'} />
          </Box>
        </HStack>
      </VStack>
      {pathname === 'auth' ? (
        <HStack
          fontSize={'sm'}
          fontWeight={500}
          width={'100%'}
          justifyContent={'center'}
        >
          <Text color={'gray.700'}>Already have an account?</Text>
          <Text
            color={'primaryColor'}
            cursor={'pointer'}
            onClick={() =>
              onNavigateFunction(ROUTES.PUBLIC.generateFullPath('LOGIN'))
            }
          >
            Login
          </Text>
        </HStack>
      ) : (
        <Button
          variant={'ghost'}
          fontSize={'sm'}
          color={'gray.600'}
          alignSelf={'center'}
          onClick={() =>
            onNavigateFunction(ROUTES.PROTECTED.generateFullPath('PROFILE'))
          }
        >
          Dashboard
        </Button>
      )}
    </AuthLayout>
  );
};
