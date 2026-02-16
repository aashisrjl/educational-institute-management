import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { emailSchema, resetPasswordSchema } from '../../schema/reset_password';
import { useAuthStore } from '../../store';
import {
  useResetPasswordQuery,
  useResetRequestQuery,
} from '../query/useResetQuery';
const defaultValues = {
  email: '',
};

export const useResetRequestForm = (onSuccessNavigation: string) => {
  const formMethods = useForm<z.infer<typeof emailSchema>>({
    defaultValues,
    resolver: zodResolver(emailSchema),
  });

  const { updateEmail } = useAuthStore();

  const { mutate: requestResetPassword } =
    useResetRequestQuery(onSuccessNavigation);

  const onResetRequest = (data: z.infer<typeof emailSchema>) => {
    updateEmail(data?.email);
    requestResetPassword(data);
  };

  return {
    requestResetMethod: formMethods,
    onResetRequest,
  };
};

const resetDefaultValues = {
  otp: '',
  email: '',
  new_password: '',
  confirm_new_password: '',
};

export const useResetForm = () => {
  const formMethods = useForm<z.infer<typeof resetPasswordSchema>>({
    defaultValues: resetDefaultValues,
    resolver: zodResolver(resetPasswordSchema),
    shouldFocusError: false,
    mode: 'onSubmit',
  });
  const { email } = useAuthStore();
  const { mutate: reset_password, isPending } = useResetPasswordQuery();

  const onResetPassword = (data: z.infer<typeof resetPasswordSchema>) => {
    reset_password({ ...data, email: email });
  };

  return {
    resetPasswordMethod: formMethods,
    onResetPassword,
    isPending,
  };
};
