import { useForm } from 'react-hook-form';
import { CategoryAverageType } from '../../types';
import { useRateCollege } from '../query/useRateCollege';

export const useRatingForm = ({
  slug,
  entityType,
}: {
  slug: string;
  entityType: string;
}) => {
  const defaultValues = {
    academic_rating: 0,
    social_life: 0,
    infrastructure: 0,
    accommodation: 0,
    placement: 0,
    faculty: 0,
    entity_id: slug,
    entity_type: entityType,
  };
  const formMethods = useForm<CategoryAverageType>({ defaultValues });

  const { mutateAsync: rateCollege, isPending } = useRateCollege();

  const onSubmit = async (data: CategoryAverageType) => {
    await rateCollege(data);
  };

  return { ratingMethods: formMethods, onSubmit, isPending };
};
