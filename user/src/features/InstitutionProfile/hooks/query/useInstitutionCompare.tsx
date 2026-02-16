import { COLLEGE_COMPARE_KEY } from '@eduPlatform/constants/queryKeys';
import { httpClient } from '@eduPlatform/lib';
import {
  HTTPCLIENT_ERROR_TYPE,
  NonFieldErrorType,
} from '@eduPlatform/lib/types';
import { IAPIResponse } from '@eduPlatform/types';
import { useQuery } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { INSTITUTION_API_ENDPOINTS } from '../../api';
import { CollegeCompareType } from '../../types';

const compareColleges = async (
  compared_college: number,
  initial_college: number,
) => {
  try {
    const response = await httpClient.get<IAPIResponse<CollegeCompareType[]>>(
      INSTITUTION_API_ENDPOINTS.COLLEGE_COMPARE,
      {
        params: {
          compared_college,
          initial_college,
        },
      },
    );
    return response;
  } catch (e: unknown) {
    const error = e as HTTPCLIENT_ERROR_TYPE<NonFieldErrorType>;
    toast.error(error?.response?.data?.message);
    throw e;
  }
};

export const useInsitutionCompare = (
  compared_college: number,
  initial_college: number,
  isEnabled: boolean,
) => {
  return useQuery({
    queryKey: [COLLEGE_COMPARE_KEY, compared_college, initial_college],
    queryFn: () => compareColleges(compared_college, initial_college),
    select: (response) => {
      return response?.data?.data[0].college.id !== initial_college
        ? response?.data?.data?.reverse()
        : response?.data?.data;
    },
    enabled: isEnabled,
  });
};
