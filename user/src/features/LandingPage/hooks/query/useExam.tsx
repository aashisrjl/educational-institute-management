import { EXAM_QUERY, RESULT_QUERY } from '@eduPlatform/constants/queryKeys';
import { httpClient } from '@eduPlatform/lib';
import { IAPIResponse } from '@eduPlatform/types';
import { useQuery } from '@tanstack/react-query';
import { LANDING_API_ENDPOINTS } from '../../api';
import { ExamCardType } from '../../types';

const examQuery = ({ type }: { type: 'on' | 'ph' | 'mock_exam' }) => {
  return httpClient.get<IAPIResponse<ExamCardType[]>>(
    type === 'mock_exam'
      ? LANDING_API_ENDPOINTS.MOCK_EXAM
      : LANDING_API_ENDPOINTS.LIVE_EXAM,
    { params: type !== 'mock_exam' && { exam_type: type } },
  );
};

export const useExam = ({ type }: { type: 'on' | 'ph' | 'mock_exam' }) => {
  return useQuery({
    queryKey: [EXAM_QUERY, type],
    queryFn: () => examQuery({ type }),
    select: (response) => response?.data?.data,
  });
};

const resultQuery = () => {
  return httpClient.get<IAPIResponse<ExamCardType[]>>(
    LANDING_API_ENDPOINTS.RESULTS,
  );
};

export const useResults = () => {
  return useQuery({
    queryKey: [RESULT_QUERY],
    queryFn: () => resultQuery(),
    select: (response) => response?.data?.data,
  });
};
