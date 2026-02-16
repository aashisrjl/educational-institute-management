import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { scholarshipSchema } from '../../schema';
import { useApplyScholarship } from '../query';

export const useScholarshipForm = () => {
  const defaultValues = {
    id: 0,
    full_name: '',
    email: '',
    phone_number: '',
    address: '',
    parent_name: '',
    parent_phone_number: '',
  };
  const formMethods = useForm<z.infer<typeof scholarshipSchema>>({
    defaultValues,
    resolver: zodResolver(scholarshipSchema),
  });

  const { mutateAsync: applyScholarship, isPending } = useApplyScholarship();

  const onSubmit = async (data: z.infer<typeof scholarshipSchema>) => {
    const { parent_name, parent_contact, id } = data;
    await applyScholarship({ parent_name, parent_contact, scholarship: id });
  };
  return { scholarshipMethods: formMethods, onSubmit, isPending };
};
