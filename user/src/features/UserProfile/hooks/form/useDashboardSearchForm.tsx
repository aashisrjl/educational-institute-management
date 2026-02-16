import { useForm } from 'react-hook-form';
import { DashboardSearchType } from '../../type';

export const useDashboardSearchForm = () => {
  const formMethods = useForm<DashboardSearchType>({
    defaultValues: { name: '' },
  });

  return {
    searchFormMethods: formMethods,
  };
};
