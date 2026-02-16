import {
  AUTHENTICATION_KEY,
  LOGIN_KEY,
  VIEW_PROFILE_KEY,
} from '@eduPlatform/constants/queryKeys';
import { User } from '@eduPlatform/enum';
import { httpClient } from '@eduPlatform/lib';
import { HTTPCLIENT_ERROR_TYPE } from '@eduPlatform/lib/types';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { TokenService } from '@eduPlatform/utility';
import { ErrorMessage } from '@eduPlatform/utility/error';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { AUTH_API_ENDPOINT } from '../../api';
import loginSchema from '../../schema/login';
import { useResendQuery } from './useOTPQuery';
import { useAuthStore } from '../../store';

const login = async (data: z.infer<typeof loginSchema>) => {
  return httpClient.post(AUTH_API_ENDPOINT.LOGIN, data);
};

export const useLoginQuery = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { mutate: resendOTP } = useResendQuery();
  const { updateEmail } = useAuthStore();
  return useMutation({
    mutationKey: [LOGIN_KEY],
    mutationFn: login,
    onSuccess: async (response) => {
      const { access, refresh } = (await response.data?.data) || {};
      if (!access || !refresh) return;
      const { role } = TokenService.getTokenDetails(access);
      if (role === User.Student) {
        TokenService.setToken('access_token', access);
        TokenService.setToken('refresh_token', refresh);
        queryClient.setQueryData([AUTHENTICATION_KEY], () => true);
        queryClient.invalidateQueries({
          queryKey: [VIEW_PROFILE_KEY],
        });
        navigate(ROUTES.PROTECTED.generateFullPath('PROFILE'));
      } else {
        toast.error('Invalid credentials');
      }
    },
    onError: (
      error: HTTPCLIENT_ERROR_TYPE<z.infer<typeof loginSchema>>,
      variable,
    ) => {
      const message =
        ErrorMessage.responseError<z.infer<typeof loginSchema>>(error);
      if (message) {
        if (message === 'Email not verified.') {
          resendOTP({ email: variable.email });
          updateEmail(variable?.email);
          navigate(ROUTES.PUBLIC.generateFullPath('REVERIFY'));
        } else {
          toast.error(message);
        }
      }
    },
  });
};
