import { httpClient } from '@eduPlatform/lib';
import { useMutation } from '@tanstack/react-query';
import { AUTH_API_ENDPOINT } from '../../api';

const verifyCaptcha = ({ data }: { data: { recaptcha: string } }) => {
  return httpClient.post(AUTH_API_ENDPOINT.VERIFY_CAPTCHA, data);
};

export const useVerifyCaptcha = () => {
  return useMutation({
    mutationKey: ['verify-captcha'],
    mutationFn: verifyCaptcha,
  });
};
