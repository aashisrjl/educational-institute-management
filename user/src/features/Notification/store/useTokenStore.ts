import { TokenService } from '@eduPlatform/utility';
import { create } from 'zustand';

type TokenStoreType = {
  deviceToken: string;
  setDeviceToken: (token: string) => void;
};

export const useTokenStore = create<TokenStoreType>((set) => ({
  deviceToken: TokenService.getToken('device-token') ?? '',
  setDeviceToken: (deviceToken) => {
    set(() => ({ deviceToken }));
  },
}));
