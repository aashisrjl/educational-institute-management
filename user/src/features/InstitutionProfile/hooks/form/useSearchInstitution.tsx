import { useForm } from 'react-hook-form';
import { SearchCollegeType } from '../../types';

export const useSearchInstitutionForm = () => {
  const initialValues = {
    education_level: {},
    university: {},
    province: {},
    district: {},
    course: {},
    name: '',
  };

  const searchFormMethods = useForm<SearchCollegeType>({
    defaultValues: initialValues,
    mode: 'onChange',
  });
  return { searchFormMethods, initialValues };
};

export const useSortInstitutionForm = () => {
  const sortFormMethods = useForm<{ type: string }>();
  return { sortFormMethods };
};
