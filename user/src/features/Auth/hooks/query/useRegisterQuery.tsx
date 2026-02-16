import { REGISTER_KEY } from '@eduPlatform/constants/queryKeys';
import { httpClient } from '@eduPlatform/lib';
import { HTTPCLIENT_ERROR_TYPE } from '@eduPlatform/lib/types';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { ErrorMessage } from '@eduPlatform/utility/error';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { AUTH_API_ENDPOINT } from '../../api';
import registerSchema from '../../schema/register';
import { useAuthStore } from '../../store';

const register = async (data: z.infer<typeof registerSchema>) => {
  const { email, password, confirm_password, education_level, ...restData } =
    data;
  const user = {
    email: email,
    password: password,
    confirm_password: confirm_password,
  };

  return httpClient.post(AUTH_API_ENDPOINT.REGISTER, {
    user,
    education_level: Number(education_level),
    ...restData,
  });
};

export const useRegisterQuery = () => {
  const { updateEmail } = useAuthStore();
  const navigate = useNavigate();
  return useMutation({
    mutationKey: [REGISTER_KEY],
    mutationFn: register,
    onSuccess: (_, variables) => {
      updateEmail(variables?.email);
      navigate(ROUTES.PUBLIC.generateFullPath('VERIFICATION'));
    },
    onError: (error: HTTPCLIENT_ERROR_TYPE<z.infer<typeof registerSchema>>) => {
      const message =
        ErrorMessage.responseError<z.infer<typeof registerSchema>>(error);
      if (message) toast.error(message);
    },
  });
};
