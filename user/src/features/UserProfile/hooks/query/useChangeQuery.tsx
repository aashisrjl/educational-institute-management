import { CHANGEPASSWORD_KEY } from '@eduPlatform/constants/queryKeys';
import { httpClient } from '@eduPlatform/lib';
import { useMutation } from '@tanstack/react-query';
import { z } from 'zod';
import { changePasswordSchema } from '../../schema/change_password';
import { PROFILE_API_ENDPOINT } from '../../api';
import { useNavigate } from 'react-router-dom';
import { HTTPCLIENT_ERROR_TYPE } from '@eduPlatform/lib/types';
import { ErrorMessage } from '@eduPlatform/utility/error';
import toast from 'react-hot-toast';

const change_password = (data: z.infer<typeof changePasswordSchema>) => {
  return httpClient.post(PROFILE_API_ENDPOINT.CHANGE_PASSWORD, data);
};

export const useChangePasswordQuery = () => {
  const navigate = useNavigate();
  return useMutation({
    mutationKey: [CHANGEPASSWORD_KEY],
    mutationFn: change_password,
    onSuccess: () => {
      navigate(-1);
    },
    onError: (
      error: HTTPCLIENT_ERROR_TYPE<z.infer<typeof changePasswordSchema>>,
    ) => {
      const message =
        ErrorMessage.responseError<z.infer<typeof changePasswordSchema>>(error);
      if (message) toast.error(message);
    },
  });
};
