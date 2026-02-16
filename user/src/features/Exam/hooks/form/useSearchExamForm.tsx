import { useForm } from 'react-hook-form';

type ExamSearchProps = {
  name: string;
};

export const useSearchExamForm = () => {
  const formMethods = useForm<ExamSearchProps>({
    defaultValues: { name: '' },
  });

  return {
    searchFormMethods: formMethods,
  };
};
