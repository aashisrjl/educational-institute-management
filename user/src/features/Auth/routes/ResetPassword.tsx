import { useState } from 'react';
import { FormProvider } from 'react-hook-form';
import { z } from 'zod';
import { SetPassword } from '../components/SetPassword';
import { Verification } from '../components/Verification';
import { useResetForm } from '../hooks/form/useResetForm';
import { resetPasswordSchema } from '../schema/reset_password';
import { useAuthStore } from '../store';
export const ResetPassword = () => {
  const [step, setStep] = useState(1);
  const { resetPasswordMethod, onResetPassword, isPending } = useResetForm();
  const stepOnefieldnames: (keyof z.infer<typeof resetPasswordSchema>)[] = [
    'otp',
  ];
  const stepTwofieldnames: (keyof z.infer<typeof resetPasswordSchema>)[] = [
    'new_password',
    'confirm_new_password',
  ];
  const { updateOTP } = useAuthStore();
  return (
    <FormProvider {...resetPasswordMethod}>
      <form
        style={{ width: '100%' }}
        onSubmit={resetPasswordMethod.handleSubmit(onResetPassword)}
      >
        {step === 1 && (
          <Verification<z.infer<typeof resetPasswordSchema>>
            verifyType="reset-password"
            name={stepOnefieldnames}
            control={resetPasswordMethod.control}
            onClickFunction={async () => {
              const validStep = await resetPasswordMethod.trigger('otp');
              if (validStep) {
                setStep(2);
              }
              updateOTP(resetPasswordMethod.getValues('otp'));
            }}
          />
        )}
        {step === 2 && (
          <SetPassword<z.infer<typeof resetPasswordSchema>>
            name={stepTwofieldnames}
            buttonText="Change Password"
            control={resetPasswordMethod.control}
            type="submit"
            isLoading={isPending}
            onBackClickFunction={() => setStep(1)}
            hasBackButton={true}
          />
        )}
      </form>
    </FormProvider>
  );
};
