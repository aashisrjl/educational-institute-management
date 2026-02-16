import {
  LIVE_EXAM_ATTEMPT_KEY,
  LIVE_EXAM_DETAIL_KEY,
  LIVE_EXAM_LIST_KEY,
  LOCALSTORAGE_ATTEMPT_KEY,
  LOCALSTORAGE_SECTION_KEY,
  SUBMIT_EXAM_KEY,
} from '@eduPlatform/constants/queryKeys';
import { httpClient } from '@eduPlatform/lib';
import { IAPIResponse } from '@eduPlatform/types';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { EXAM_API_ENDPOINTS } from '../../api';
import { AnswerAttemptType, SubmitAnswerType } from '../../type';
import toast from 'react-hot-toast';
import {
  HTTPCLIENT_ERROR_TYPE,
  NonFieldErrorType,
} from '@eduPlatform/lib/types';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { pathWithTrailingSlash } from '@eduPlatform/utility/generateRoutes';
import { ErrorMessage } from '@eduPlatform/utility/error';

const exam_attempt = (data: AnswerAttemptType) => {
  return httpClient.post(EXAM_API_ENDPOINTS.EXAM_ATTEMPT, data);
};

const get_exam_attempt_data = (id: number) => {
  return httpClient.get<IAPIResponse<AnswerAttemptType[]>>(
    pathWithTrailingSlash(EXAM_API_ENDPOINTS.GET_EXAM_ATTEMPT_DATA, { id: id }),
  );
};

const submit_exam = (data: SubmitAnswerType) => {
  const { exam } = data;
  const attempt_id = localStorage.getItem(LOCALSTORAGE_ATTEMPT_KEY) ?? 0;
  return httpClient.patch(
    pathWithTrailingSlash(EXAM_API_ENDPOINTS.SUBMIT_EXAM, { id: attempt_id }),
    { exam },
  );
};

// Individual question attempt query
export const useExamAttemptQuery = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: [LIVE_EXAM_ATTEMPT_KEY],
    mutationFn: exam_attempt,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [LIVE_EXAM_ATTEMPT_KEY],
      });
    },
  });
};

export const useExamAttemptDataQuery = (id: number) => {
  return useQuery({
    queryKey: [LIVE_EXAM_ATTEMPT_KEY],
    queryFn: () => get_exam_attempt_data(id),
    select: (response) => response?.data?.data,
  });
};

export const useAnswerSubmit = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: [SUBMIT_EXAM_KEY],
    mutationFn: submit_exam,
    onSuccess: (response) => {
      const exam_id = response?.data?.data?.exam_details?.id;
      toast.success(response?.data?.message, { duration: 4000 });
      localStorage.removeItem(LOCALSTORAGE_ATTEMPT_KEY);
      localStorage.removeItem(
        pathWithTrailingSlash(LOCALSTORAGE_SECTION_KEY, { exam_id: exam_id }),
      );
      queryClient.invalidateQueries({
        queryKey: [LIVE_EXAM_LIST_KEY],
      });
      queryClient.invalidateQueries({
        queryKey: [LIVE_EXAM_DETAIL_KEY],
      });
      navigate(ROUTES.PROTECTED.generateFullPath('PROFILE'));
    },
    onError: (error: HTTPCLIENT_ERROR_TYPE<NonFieldErrorType>) => {
      const message = ErrorMessage.responseError<NonFieldErrorType>(error);
      toast.error(message);
    },
  });
};
