import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import otpSchema from '../../schema/otp';
import { useAuthStore } from '../../store';
import { useOTPQuery, useResendQuery } from '../query/useOTPQuery';
import { useResetRequestQuery } from '../query/useResetQuery';

export const useOTPForm = () => {
  const { mutate: sendOTP, isPending: isSendOTPPending } = useOTPQuery();
  const { mutate: resendOTP } = useResendQuery();
  const { mutate: requestReset } = useResetRequestQuery();
  const defaultValues = {
    otp: '',
    email: '',
    type: '',
  };
  const formMethods = useForm<z.infer<typeof otpSchema>>({
    defaultValues,
    resolver: zodResolver(otpSchema),
  });

  const { email } = useAuthStore();

  const onSubmitOTP = (data: z.infer<typeof otpSchema>) => {
    sendOTP({
      ...data,
      email: email,
    });
  };

  const onRequestResetResend = (restartTimer: () => void) => {
    requestReset({
      email: email,
    });
    restartTimer();
  };

  const onResendOTP = (restartTimer: () => void) => {
    resendOTP({
      email: email,
    });
    restartTimer();
  };
  return {
    otpMethod: formMethods,
    onSubmitOTP,
    onResendOTP,
    onRequestResetResend,
    isSendOTPPending,
  };
};
