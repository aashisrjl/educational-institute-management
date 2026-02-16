import { useResetRequestQuery } from '@eduPlatform/features/Auth';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { changePasswordSchema } from '../../schema/change_password';
import { useViewProfileQuery } from '../query';
import { useChangePasswordQuery } from '../query/useChangeQuery';
const defaultValues = {
  old_password: '',
  new_password: '',
  confirm_new_password: '',
};

export const useSetPassword = () => {
  const formMethods = useForm<z.infer<typeof changePasswordSchema>>({
    defaultValues,
    resolver: zodResolver(changePasswordSchema),
    shouldFocusError: false,
    mode: 'onSubmit',
  });

  const { mutate: requestReset } = useResetRequestQuery(
    ROUTES.PROTECTED.generateFullPath('RESETPASSWORD'),
  );
  const { mutate: change_password, isPending } = useChangePasswordQuery();
  const onSetPassword = (data: z.infer<typeof changePasswordSchema>) => {
    change_password(data);
  };

  const { data: userData } = useViewProfileQuery();

  const onRequestResetPassword = () => {
    requestReset({
      email: userData?.email ?? '',
    });
  };

  return {
    setPasswordMethod: formMethods,
    onSetPassword,
    onRequestResetPassword,
    isPending,
  };
};
