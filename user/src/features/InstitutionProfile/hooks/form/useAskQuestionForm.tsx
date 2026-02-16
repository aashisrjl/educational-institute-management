import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { askQuestionSchema } from '../../schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAskQuestionQuery } from '../query/useQuestionQuery';

export const useAskQuestionForm = (slug: string, entity_type: string) => {
  const defaultValues = {
    ask_text: '',
  };
  const formMethods = useForm<z.infer<typeof askQuestionSchema>>({
    defaultValues,
    resolver: zodResolver(askQuestionSchema),
  });

  const { mutateAsync: askQuestion } = useAskQuestionQuery();

  const onSubmit = async (data: z.infer<typeof askQuestionSchema>) => {
    await askQuestion({ ...data, slug: slug, entity_type });
    formMethods.reset();
  };
  return { askQuestionMethod: formMethods, onSubmit };
};
