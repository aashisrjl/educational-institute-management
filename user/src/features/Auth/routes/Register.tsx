import { Recaptcha } from '@eduPlatform/components/Recaptcha';
import { ErrorMessage } from '@eduPlatform/utility/error';
import { RefObject, useRef, useState } from 'react';
import ReCAPTCHA from 'react-google-recaptcha';
import { FormProvider } from 'react-hook-form';
import toast from 'react-hot-toast';
import { z } from 'zod';
import { SetPassword } from '../components/SetPassword';
import { UserDetails } from '../components/UserDetails';
import { useGetEducationLevel } from '../hooks';
import { useRegisterForm } from '../hooks/form/useRegitserForm';
import { useVerifyCaptcha } from '../hooks/form/useVerifyCaptcha';
import registerSchema from '../schema/register';
import { PrivacyPolicy } from '../components/PrivacyPolicy';

export const Register = () => {
  const [step, setStep] = useState(1);
  const { registerMethods, onSubmit, isPending } = useRegisterForm();
  const { data: education_level } = useGetEducationLevel();
  const options = education_level?.map((item: { id: number; name: string }) =>
    Object.assign({ value: item.id.toString(), label: item.name }),
  );

  const { mutateAsync: onVerify } = useVerifyCaptcha();

  const stepOnefieldnames: (keyof z.infer<typeof registerSchema>)[] = [
    'first_name',
    'middle_name',
    'last_name',
    'phone_number',
    'education_level',
    'email',
    'dob',
    'address',
    'gender',
    'user_education',
    'previous_institution',
  ];
  const stepTwofieldnames: (keyof z.infer<typeof registerSchema>)[] = [
    'password',
    'confirm_password',
  ];

  const captchaRef = useRef() as RefObject<ReCAPTCHA>;
  const resetCatpcha = () => {
    setButtonDisable(true);
    captchaRef?.current?.reset();
  };

  const [isButtonDisabled, setButtonDisable] = useState(true);
  const register = (data: z.infer<typeof registerSchema>) => {
    onSubmit(data).catch(() => {
      resetCatpcha();
    });
  };
  const verifyCaptcha = async (token: string) => {
    onVerify({ data: { recaptcha: token } })
      .then(() => setButtonDisable(false))
      .catch((error) => {
        toast.error(ErrorMessage.responseError(error));
        resetCatpcha();
      });
  };
  return (
    <FormProvider {...registerMethods}>
      <form
        style={{ width: '100%' }}
        onSubmit={registerMethods.handleSubmit(register)}
      >
        {step === 1 && (
          <UserDetails
            name={stepOnefieldnames}
            control={registerMethods.control}
            options={options}
            onClickFunction={async () => {
              const validStep =
                await registerMethods.trigger(stepOnefieldnames);
              if (validStep) {
                setStep(2);
              }
            }}
          />
        )}
        {step === 2 && (
          <SetPassword<z.infer<typeof registerSchema>>
            name={stepTwofieldnames}
            hasBackButton={true}
            buttonText="Sign up"
            control={registerMethods.control}
            isLoading={isPending}
            onBackClickFunction={() => {
              setStep(1);
              resetCatpcha();
            }}
            onClickFunction={async () => {
              const validStep =
                await registerMethods.trigger(stepTwofieldnames);
              if (validStep) {
                setStep(3);
              }
            }}
            isButtonDisabled={isButtonDisabled}
            captcha={
              <Recaptcha
                captchaRef={captchaRef}
                verifyCaptcha={verifyCaptcha}
              />
            }
          />
        )}
        {step === 3 && (
          <PrivacyPolicy
            onDecline={() => {
              registerMethods.reset();
              setStep(1);
              resetCatpcha();
            }}
            onAccept="submit"
            onBack={() => {
              setStep(2);
              resetCatpcha();
            }}
          />
        )}
      </form>
    </FormProvider>
  );
};
