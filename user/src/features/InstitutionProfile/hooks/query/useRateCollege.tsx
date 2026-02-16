import {
  COLLEGE_DETAILS,
  RATE_COLLEGE,
  UNIVERSITY_DETAIL,
} from '@eduPlatform/constants/queryKeys';
import { httpClient } from '@eduPlatform/lib';
import {
  HTTPCLIENT_ERROR_TYPE,
  NonFieldErrorType,
} from '@eduPlatform/lib/types';
import { ErrorMessage } from '@eduPlatform/utility/error';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { INSTITUTION_API_ENDPOINTS } from '../../api';
import { CategoryAverageType } from '../../types';
import { Institutions } from '@eduPlatform/enum';

const rateCollege = (data: CategoryAverageType) => {
  return httpClient.post(INSTITUTION_API_ENDPOINTS.RATE_COLLEGE, data);
};

export const useRateCollege = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: [RATE_COLLEGE],
    mutationFn: rateCollege,
    onSuccess: (response, variables) => {
      variables?.entity_type === Institutions?.college
        ? queryClient.invalidateQueries({ queryKey: [COLLEGE_DETAILS] })
        : queryClient.invalidateQueries({ queryKey: [UNIVERSITY_DETAIL] });
      toast.success(response?.data?.message);
    },
    onError: (error: HTTPCLIENT_ERROR_TYPE<NonFieldErrorType>) => {
      const message = ErrorMessage.responseError(error);
      toast.error(message);
    },
  });
};
