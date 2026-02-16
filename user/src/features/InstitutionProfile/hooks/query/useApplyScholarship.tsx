import {
  APPLY_SCHOLARSHIP,
  LIST_SCHOLARSHIP_KEY,
} from '@eduPlatform/constants/queryKeys';
import { httpClient } from '@eduPlatform/lib';
import { HTTPCLIENT_ERROR_TYPE } from '@eduPlatform/lib/types';
import { ErrorMessage } from '@eduPlatform/utility/error';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { INSTITUTION_API_ENDPOINTS } from '../../api';
import { pathWithTrailingSlash } from '@eduPlatform/utility/generateRoutes';
import { ScholarshipType } from '../../types';
import { IAPIResponse } from '@eduPlatform/types';

type ApplyScholarship = {
  parent_name: string;
  parent_contact: string;
  scholarship: number;
};

type ApplyScholarshipError = {
  detail: string;
};

const applyScholarship = (data: ApplyScholarship) => {
  return httpClient.post(INSTITUTION_API_ENDPOINTS.SCHOLARSHIP_APPLY, data);
};

const getScholarshipList = (slug: string, entity_type: string) => {
  return httpClient.get<IAPIResponse<ScholarshipType[]>>(
    pathWithTrailingSlash(INSTITUTION_API_ENDPOINTS.SCHOLARSHIP_LIST, {
      entity_id: slug,
      entity_type,
    }),
  );
};

export const useApplyScholarship = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: [APPLY_SCHOLARSHIP],
    mutationFn: applyScholarship,
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: [LIST_SCHOLARSHIP_KEY] });
      toast.success(response?.data?.message);
    },
    onError: (error: HTTPCLIENT_ERROR_TYPE<ApplyScholarshipError>) => {
      const message = ErrorMessage.responseError<ApplyScholarshipError>(error);
      toast.error(message);
    },
  });
};

export const useScholarshipList = (slug: string, entity_type: string) => {
  return useQuery({
    queryKey: [LIST_SCHOLARSHIP_KEY, slug],
    queryFn: () => getScholarshipList(slug, entity_type),
    select: (response) => response?.data?.data,
  });
};
