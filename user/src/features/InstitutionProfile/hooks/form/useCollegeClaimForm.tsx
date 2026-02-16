import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { claimCollegeSchema } from '../../schema';
import {
  ClaimInstitutionType,
  useInstitutionClaim,
} from '../query/useInstitutionClaim';

export const useCollegeClaimForm = (id: number, entity_type: string) => {
  const { mutateAsync: collegeClaim, isPending } = useInstitutionClaim();
  const defaultValues = {
    full_name: '',
    official_email: '',
    mobile_no: '',
    landline_no: '',
    linked_in_url: '',
    designation: '',
  };
  const formMethods = useForm<z.infer<typeof claimCollegeSchema>>({
    defaultValues,
    resolver: zodResolver(claimCollegeSchema),
  });

  const onSubmit = async (data: z.infer<typeof claimCollegeSchema>) => {
    const claimData: ClaimInstitutionType = {
      ...data,
      entity_id: id,
      entity_type: entity_type,
    };

    await collegeClaim(claimData);
    formMethods.reset();
  };

  return { collegeClaimMethods: formMethods, onSubmit, isPending };
};
