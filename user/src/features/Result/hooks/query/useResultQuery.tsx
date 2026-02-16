import {
  RESULT_DETAIL_KEY,
  RESULT_PREVIEW_KEY,
} from '@eduPlatform/constants/queryKeys';
import { httpClient } from '@eduPlatform/lib';
import { IAPIResponse } from '@eduPlatform/types';
import { pathWithTrailingSlash } from '@eduPlatform/utility/generateRoutes';
import { useQuery } from '@tanstack/react-query';
import { RESULT_API_ENDPOINTS } from '../../api';
import { ExamResultType, ResultPreviewDataType } from '../../type';

const get_result_data = (id: number) => {
  return httpClient.get<IAPIResponse<ExamResultType>>(
    pathWithTrailingSlash(RESULT_API_ENDPOINTS.GET_RESULT_DETAIL, {
      exam_request_id: id.toString(),
    }),
  );
};

const get_result_preview = (exam_id: number, question_id: number) => {
  return httpClient.get<IAPIResponse<Array<ResultPreviewDataType>>>(
    pathWithTrailingSlash(RESULT_API_ENDPOINTS.GET_RESULT_PREVIEW, {
      exam_id,
      question_id,
    }),
  );
};

export const useResultQuery = (id: number) => {
  return useQuery({
    queryKey: [RESULT_DETAIL_KEY, id],
    queryFn: () => get_result_data(id),
    select: (response) => response?.data?.data,
  });
};

export const useResultPreviewQuery = (exam_id: number, question_id: number) => {
  return useQuery({
    queryKey: [RESULT_PREVIEW_KEY, exam_id],
    queryFn: () => get_result_preview(exam_id, question_id),
    select: (response) => response?.data?.data,
  });
};
