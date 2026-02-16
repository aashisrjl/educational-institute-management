import {
  generateToken,
  registerForNotification,
  useTokenStore,
} from '@eduPlatform/features/Notification';
import { TokenService } from '@eduPlatform/utility';
import { useEffect } from 'react';

export const useRegisterDevice = () => {
  const { setDeviceToken } = useTokenStore();

  const getPermission = async () => {
    try {
      if (Notification.permission !== 'granted') {
        const token = await generateToken();
        TokenService.setToken('device-token', token);
        setDeviceToken(token);
        const { user_id } = TokenService.getTokenDetails();
        if (user_id) {
          await registerForNotification({ user: user_id, token });
        }
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getPermission();
  }, []);
};
