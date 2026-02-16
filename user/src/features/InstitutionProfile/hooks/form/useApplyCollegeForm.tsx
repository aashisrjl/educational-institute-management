import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useParams } from 'react-router-dom';
import { z } from 'zod';
import { applyCollegeSchema } from '../../schema/applyCollegeSchema';
import { InstitutionParamsType } from '../../types';
import { useApplyForInstitution } from '../query/useInstitutionApply';
import { useLocationParams } from '@eduPlatform/hooks/useLocationParams';

export const useApplyCollegeForm = () => {
  const defaultValues = {
    classification_id: 0,
    classification_title: '',
    classification_type: '',
    parent_name: '',
    parent_phone_number: '',
    user: 0,
    id: 0,
    entity_type: '',
    status: '',
  };
  const formMethods = useForm<z.infer<typeof applyCollegeSchema>>({
    defaultValues,
    resolver: zodResolver(applyCollegeSchema),
  });

  const { mutateAsync: institutionApply, isPending } = useApplyForInstitution();

  const { slug } = useParams<InstitutionParamsType>();
  const { entity_type } = useLocationParams<InstitutionParamsType>([
    { key: 'entity_type', index: 0 },
  ]);

  const onSubmit = async (data: z.infer<typeof applyCollegeSchema>) => {
    await institutionApply({
      classification_id: Number(data?.classification_data?.id),
      classification_type: data?.classification_type,
      parent_name: data?.parent_name,
      parent_phone_number: data?.parent_phone_number,
      slug: slug ?? '',
      entity_type: entity_type ?? '',
    });
  };

  return { applyCollegeMethods: formMethods, onSubmit, isPending };
};
