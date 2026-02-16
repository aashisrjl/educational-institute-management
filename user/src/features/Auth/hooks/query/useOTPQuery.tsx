import {
  OTP_VERIFICATION_KEY,
  RESEND_OTP_KEY,
} from '@eduPlatform/constants/queryKeys';
import { httpClient } from '@eduPlatform/lib';
import { HTTPCLIENT_ERROR_TYPE } from '@eduPlatform/lib/types';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { ErrorMessage } from '@eduPlatform/utility/error';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { AUTH_API_ENDPOINT } from '../../api';
import otpSchema from '../../schema/otp';
import { emailSchema } from '../../schema/reset_password';
import { useAuthStore } from '../../store';

const otp_verification = (data: z.infer<typeof otpSchema>) => {
  return httpClient.post(AUTH_API_ENDPOINT.VERIFY_OTP, data);
};

const resend_OTP = (data: z.infer<typeof emailSchema>) => {
  return httpClient.post(AUTH_API_ENDPOINT.RESEND_OTP, data);
};

export const useOTPQuery = () => {
  const navigate = useNavigate();
  const { clearStates } = useAuthStore();
  return useMutation({
    mutationKey: [OTP_VERIFICATION_KEY],
    mutationFn: otp_verification,
    onSuccess: (response) => {
      clearStates();
      toast.success(response?.data?.message);
      navigate(ROUTES.PUBLIC.generateFullPath('LOGIN'));
    },
    onError: (error: HTTPCLIENT_ERROR_TYPE<z.infer<typeof otpSchema>>) => {
      const message =
        ErrorMessage.responseError<z.infer<typeof otpSchema>>(error);
      if (message) toast.error(message);
    },
  });
};

export const useResendQuery = () => {
  const navigate = useNavigate();
  return useMutation({
    mutationKey: [RESEND_OTP_KEY],
    mutationFn: resend_OTP,
    onSuccess: (response) => {
      toast.success(response?.data?.message);
    },
    onError: (error: HTTPCLIENT_ERROR_TYPE<z.infer<typeof emailSchema>>) => {
      const message =
        ErrorMessage.responseError<z.infer<typeof emailSchema>>(error);
      if (message) toast.error(message);
      navigate(-1);
    },
  });
};
