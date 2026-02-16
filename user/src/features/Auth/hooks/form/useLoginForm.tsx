import {
  generateToken,
  registerForNotification,
} from '@eduPlatform/features/Notification';
import { useTokenStore } from '@eduPlatform/features/Notification/';
import { TokenService } from '@eduPlatform/utility';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import loginSchema from '../../schema/login';
import { useLoginQuery } from '../query/useLoginQuery';

const defaultValues = {
  email: '',
  password: '',
};

export const useLoginForm = () => {
  const formMethods = useForm<z.infer<typeof loginSchema>>({
    defaultValues,
    resolver: zodResolver(loginSchema),
  });

  const { setDeviceToken } = useTokenStore();
  const { mutateAsync: login, isPending } = useLoginQuery();

  const onLoginSubmit = async (data: z.infer<typeof loginSchema>) => {
    try {
      await login(data);
      const token = await generateToken();
      TokenService.setToken('device-token', token);
      setDeviceToken(token);
      const { user_id } = TokenService.getTokenDetails();
      await registerForNotification({ user: user_id, token });
    } catch (error) {
      console.error(error);
      throw error;
    }
  };

  return {
    loginMethods: formMethods,
    onLoginSubmit,
    isPending,
  };
};
