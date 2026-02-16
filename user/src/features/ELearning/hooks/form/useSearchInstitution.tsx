import { useForm } from 'react-hook-form';
import { MaterialsSearchType } from '@eduPlatform/features/ELearning';
import { Materials } from '@eduPlatform/enum';

export const useSearchMaterialsForm = () => {
  const searchFormMethods = useForm<MaterialsSearchType>({
    defaultValues: {
      entity_type: Materials.course,
      name: '',
      entity_id: '',
    },
  });
  return { searchFormMethods };
};
