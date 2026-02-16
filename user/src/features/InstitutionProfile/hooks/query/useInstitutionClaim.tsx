import { httpClient } from '@eduPlatform/lib';
import {
  HTTPCLIENT_ERROR_TYPE,
  NonFieldErrorType,
} from '@eduPlatform/lib/types';
import { ErrorMessage } from '@eduPlatform/utility/error';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { INSTITUTION_API_ENDPOINTS } from '../../api';
import { z } from 'zod';
import { claimCollegeSchema } from '../../schema';

export type ClaimInstitutionType = {
  full_name: string;
  official_email: string;
  mobile_no: string;
  landline_no: string;
  linked_in_url: string;
  designation: string;
  entity_id: number;
  entity_type: string;
};

const claimInstitution = (data: ClaimInstitutionType) => {
  return httpClient.post(INSTITUTION_API_ENDPOINTS.CLAIM_INSTITUTION, data);
};

export const useInstitutionClaim = () => {
  return useMutation({
    mutationFn: claimInstitution,
    onSuccess: (response) => {
      toast.success(response?.data?.message);
    },
    onError: (
      error: HTTPCLIENT_ERROR_TYPE<
        NonFieldErrorType | z.infer<typeof claimCollegeSchema>
      >,
    ) => {
      const message = ErrorMessage.responseError(error);
      toast.error(message);
    },
  });
};
