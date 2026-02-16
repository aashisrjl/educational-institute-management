import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import editProfileSchema from '../../schema/edit_profile';
import { useEditProfileQuery } from '../query/useEditProfileQuery';

export const editProfileValues = {
  profile_picture: null,
  first_name: '',
  middle_name: '',
  last_name: '',
  email: '',
  phone_number: '',
  dob: '',
  education_level: '',
  address: '',
  gender: '',
  previous_institution: '',
};

export const useEditProfileForm = (onClose: () => void) => {
  const formMethods = useForm<z.infer<typeof editProfileSchema>>({
    defaultValues: editProfileValues,
    resolver: zodResolver(editProfileSchema),
  });

  const {
    mutate: editProfile,
    isError,
    error,
    isPending,
  } = useEditProfileQuery(onClose);
  const onEdit = (data: z.infer<typeof editProfileSchema>) => {
    const { profile_picture, ...restData } = data;
    const isFile = profile_picture instanceof File;
    editProfile(isFile ? data : restData);
  };

  return {
    setEditMethods: formMethods,
    onEdit,
    isError,
    error,
    isPending,
  };
};
