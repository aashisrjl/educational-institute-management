import { create } from 'zustand';

type AuthStoreType = {
  email: string;
  otp: string;
  updateEmail: (email: string) => void;
  updateOTP: (otp: string) => void;
  clearStates: () => void;
};

export const useAuthStore = create<AuthStoreType>((set) => ({
  email: '',
  otp: '',
  updateEmail: (email: string) => {
    set(() => ({ email: email }));
  },
  updateOTP: (otp: string) => {
    set(() => ({ otp: otp }));
  },
  clearStates: () => {
    set(() => ({
      email: '',
      otp: '',
    }));
  },
}));
