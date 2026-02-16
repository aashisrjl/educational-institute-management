import { useForm } from 'react-hook-form';
import { SearchBookmarkType } from '../../type';

export const useBookmarkSearchForm = () => {
  const formMethods = useForm<SearchBookmarkType>({
    defaultValues: { name: '' },
  });
  return { searchBookmarkMethods: formMethods };
};
