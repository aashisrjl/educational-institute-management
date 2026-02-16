import { Box, Button, HStack, Image, Text, VStack } from '@chakra-ui/react';
import { LoginIllustration } from '@eduPlatform/assets/images';
import { AuthLayout } from '@eduPlatform/components/Elements';
import FormControl from '@eduPlatform/components/Elements/Form/FormControl';
import { Recaptcha } from '@eduPlatform/components/Recaptcha';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { ErrorMessage } from '@eduPlatform/utility/error';
import { RefObject, useRef, useState } from 'react';
import ReCAPTCHA from 'react-google-recaptcha';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import { z } from 'zod';
import { useLoginForm } from '../hooks/form/useLoginForm';
import { useVerifyCaptcha } from '../hooks/form/useVerifyCaptcha';
import loginSchema from '../schema/login';
export const Login = () => {
  const { loginMethods, onLoginSubmit, isPending } = useLoginForm();
  const { mutateAsync: onVerify } = useVerifyCaptcha();
  const captchaRef = useRef() as RefObject<ReCAPTCHA>;
  const [loginDisabled, setIsDisabled] = useState(true);
  const resetCatpcha = () => {
    setIsDisabled(true);
    captchaRef?.current?.reset();
  };
  const login = (data: z.infer<typeof loginSchema>) => {
    onLoginSubmit(data).catch(() => {
      resetCatpcha();
    });
  };
  const verifyCaptcha = async (token: string) => {
    onVerify({ data: { recaptcha: token } })
      .then(() => setIsDisabled(false))
      .catch((error) => {
        toast.error(ErrorMessage.responseError(error));
        resetCatpcha();
      });
  };
  return (
    <AuthLayout>
      <HStack width={'100%'} gap={5}>
        <VStack flex={1} gap={{ base: 6, lg: 8 }}>
          <VStack alignItems={'flex-start'} width={'100%'}>
            <Text fontWeight={'bolder'} fontSize={'xl'}>
              Login
            </Text>
            <Text color={'gray.500'} fontSize={{ base: 'sm', lg: 'md' }}>
              Please fill up the following form to login.
            </Text>
          </VStack>
          <form
            onSubmit={loginMethods.handleSubmit(login)}
            style={{ width: '100%' }}
          >
            <VStack gap={{ base: 6, lg: 8 }}>
              <VStack width={'100%'} gap={4}>
                <FormControl
                  name="email"
                  inputControl={'input'}
                  control={loginMethods.control}
                  label={'Email'}
                  placeholder={'Enter Email'}
                  required={true}
                  hasBorder={true}
                />
                <FormControl
                  name="password"
                  inputControl={'password'}
                  control={loginMethods.control}
                  label={'Password'}
                  placeholder={'Enter Password'}
                  required={true}
                  hasBorder={true}
                />
                <Recaptcha
                  captchaRef={captchaRef}
                  verifyCaptcha={verifyCaptcha}
                />
                <Text
                  fontSize={'sm'}
                  alignSelf={'end'}
                  color={'gray.700'}
                  textAlign={'right'}
                >
                  <Link to={ROUTES.PUBLIC.generateFullPath('FORGOTPASSWORD')}>
                    Forgot Password?
                  </Link>
                </Text>
              </VStack>
              <Button
                width={'100%'}
                display={'flex'}
                type="submit"
                isDisabled={loginDisabled}
                isLoading={isPending}
              >
                Login
              </Button>
            </VStack>
          </form>
          <HStack fontSize={'sm'}>
            <Text color={'gray.700'}>Don't have and Account?</Text>
            <Text color={'primaryColor'}>
              <Link to={ROUTES.PUBLIC.generateFullPath('REGISTER')}>
                Register
              </Link>
            </Text>
          </HStack>
        </VStack>
        <Box
          flex={1}
          display={{ base: 'none', lg: 'flex' }}
          justifyContent={'center'}
        >
          <Image src={LoginIllustration} width={'80%'} />
        </Box>
      </HStack>
    </AuthLayout>
  );
};
