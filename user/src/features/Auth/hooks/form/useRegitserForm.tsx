import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import registerSchema from '../../schema/register';
import { useRegisterQuery } from '../query/useRegisterQuery';
const defaultValues = {
  first_name: '',
  middle_name: '',
  last_name: '',
  email: '',
  phone_number: '',
  dob: '',
  education_level: '',
  address: '',
  password: '',
  confirm_password: '',
  gender: '',
  user_education: '',
  previous_institution: '',
};

export const useRegisterForm = () => {
  const formMethods = useForm<z.infer<typeof registerSchema>>({
    defaultValues,
    resolver: zodResolver(registerSchema),
    shouldFocusError: false,
    mode: 'onSubmit',
  });

  const { mutateAsync: register, isPending } = useRegisterQuery();

  const onSubmit = async (data: z.infer<typeof registerSchema>) => {
    await register(data);
  };

  return {
    registerMethods: formMethods,
    onSubmit,
    isPending,
  };
};
