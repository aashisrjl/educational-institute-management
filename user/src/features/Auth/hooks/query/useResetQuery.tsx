import { REQUEST_RESET_KEY, RESET_KEY } from '@eduPlatform/constants/queryKeys';
import { httpClient } from '@eduPlatform/lib';
import { HTTPCLIENT_ERROR_TYPE } from '@eduPlatform/lib/types';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { ErrorMessage } from '@eduPlatform/utility/error';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { AUTH_API_ENDPOINT } from '../../api';
import { emailSchema, resetPasswordSchema } from '../../schema/reset_password';
import { useAuthStore } from '../../store';

export const reset_request = (data: z.infer<typeof emailSchema>) => {
  return httpClient.post(AUTH_API_ENDPOINT.REQUEST_RESET_PASSWORD, data);
};

const reset_password = (data: z.infer<typeof resetPasswordSchema>) => {
  return httpClient.post(AUTH_API_ENDPOINT.RESET_PASSWORD, data);
};

export const useResetRequestQuery = (onSuccessNavigation?: string) => {
  const { updateEmail, clearStates } = useAuthStore();
  const navigate = useNavigate();
  return useMutation({
    mutationKey: [REQUEST_RESET_KEY],
    mutationFn: reset_request,
    onSuccess: (response, variables) => {
      toast.success(response?.data?.message);
      updateEmail(variables?.email);
      if (onSuccessNavigation) {
        navigate(onSuccessNavigation);
      }
    },
    onError: (error: HTTPCLIENT_ERROR_TYPE<z.infer<typeof emailSchema>>) => {
      clearStates();
      const message =
        ErrorMessage.responseError<z.infer<typeof emailSchema>>(error);
      if (message) toast.error(message);
    },
  });
};

export const useResetPasswordQuery = () => {
  const navigate = useNavigate();
  const { clearStates } = useAuthStore();
  return useMutation({
    mutationKey: [RESET_KEY],
    mutationFn: reset_password,
    onSuccess: (response) => {
      toast.success(response?.data?.message);
      clearStates();
      navigate(ROUTES.PUBLIC.generateFullPath('LOGIN'));
    },
    onError: (
      error: HTTPCLIENT_ERROR_TYPE<z.infer<typeof resetPasswordSchema>>,
    ) => {
      const message =
        ErrorMessage.responseError<z.infer<typeof resetPasswordSchema>>(error);
      if (message) toast.error(message);
      navigate(-1);
    },
  });
};
