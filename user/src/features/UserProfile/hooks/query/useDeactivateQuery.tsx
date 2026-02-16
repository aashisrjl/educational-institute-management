import { useLogoutQuery } from '@eduPlatform/features/Auth';
import { httpClient } from '@eduPlatform/lib';
import {
  HTTPCLIENT_ERROR_TYPE,
  NonFieldErrorType,
} from '@eduPlatform/lib/types';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { PROFILE_API_ENDPOINT } from '../../api';

const deactiveAccount = (data: { is_active: boolean }) => {
  return httpClient.patch(PROFILE_API_ENDPOINT.DEACTIVATE_ACCOUNT, data);
};

export const useDeactivateAccount = () => {
  const { logout } = useLogoutQuery();
  return useMutation({
    mutationKey: [PROFILE_API_ENDPOINT.DEACTIVATE_ACCOUNT],
    mutationFn: deactiveAccount,
    onSuccess: () => {
      logout();
    },
    onError: (error: HTTPCLIENT_ERROR_TYPE<NonFieldErrorType>) => {
      toast.error(error?.response?.data?.message);
    },
  });
};
