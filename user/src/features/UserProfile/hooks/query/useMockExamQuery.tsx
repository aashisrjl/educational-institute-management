import { MOCK_EXAM_LIST_KEY } from '@eduPlatform/constants/queryKeys';
import { httpClient } from '@eduPlatform/lib';
import { IAPIResponse } from '@eduPlatform/types';
import { useQuery } from '@tanstack/react-query';
import { PROFILE_API_ENDPOINT } from '../../api';
import { MockExamType } from '../../type';

const mock_exam_list = (name?: string, course?: string) => {
  return httpClient.get<IAPIResponse<MockExamType[]>>(
    PROFILE_API_ENDPOINT.MOCK_EXAM_LIST,
    { params: { name, course } },
  );
};

export const useMockExamList = (name?: string, course?: string) => {
  return useQuery({
    queryKey: [MOCK_EXAM_LIST_KEY, name, course],
    queryFn: () => mock_exam_list(name, course),
    select: (response) => response?.data?.data,
  });
};
