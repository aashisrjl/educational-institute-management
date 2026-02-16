import { useForm } from 'react-hook-form';
import { SearchForm } from '../types';
import { Institutions } from '@eduPlatform/enum';

export const useLandingForm = () => {
  const formMethods = useForm<SearchForm>({
    defaultValues: { name: '', entity_type: Institutions.college },
  });

  return {
    searchMethods: formMethods,
  };
};
