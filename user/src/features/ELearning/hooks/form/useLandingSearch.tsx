import { useForm } from 'react-hook-form';
import { LandingSearchForm } from '@eduPlatform/features/ELearning';
import { Materials } from '@eduPlatform/enum';

export const useLandingSearch = () => {
  const formMethods = useForm<LandingSearchForm>({
    defaultValues: { name: '', entity_type: Materials.course },
  });

  return {
    searchMethods: formMethods,
  };
};
