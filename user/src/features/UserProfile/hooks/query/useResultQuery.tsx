import { httpClient } from '@eduPlatform/lib';
import { PROFILE_API_ENDPOINT } from '../../api';
import { useQuery } from '@tanstack/react-query';
import { RESULT_LIST_KEY } from '@eduPlatform/constants/queryKeys';
import { IAPIResponse } from '@eduPlatform/types';
import { ResultDataType } from '../../type';

const result_list = (name?: string) => {
  return httpClient.get<IAPIResponse<ResultDataType>>(
    PROFILE_API_ENDPOINT.RESULT_LISTS,
    { params: name && { name } },
  );
};

export const useResultListQuery = (name?: string) => {
  return useQuery({
    queryKey: [RESULT_LIST_KEY, name],
    queryFn: () => result_list(name),
    select: (response) => response?.data?.data?.exam_result,
  });
};
