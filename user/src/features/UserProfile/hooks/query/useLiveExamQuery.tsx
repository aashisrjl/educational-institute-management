import {
  ATTEMPT_EXAM_KEY,
  CANCEL_APPLY_REQUEST,
  EXAM_APPLY_KEY,
  EXAM_REAPPLY_KEY,
  LIVE_EXAM_LIST_KEY,
  LOCALSTORAGE_ATTEMPT_KEY,
} from '@eduPlatform/constants/queryKeys';
import { httpClient } from '@eduPlatform/lib';
import {
  HTTPCLIENT_ERROR_TYPE,
  NonFieldErrorType,
} from '@eduPlatform/lib/types';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { IAPIResponse } from '@eduPlatform/types';
import { ErrorMessage } from '@eduPlatform/utility/error';
import { pathWithTrailingSlash } from '@eduPlatform/utility/generateRoutes';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { PROFILE_API_ENDPOINT } from '../../api';
import {
  AdmitCardUserInfoType,
  AttemptExamType,
  ExamApplyType,
  ExamType,
} from '../../type';

type ExamAttemptedErrorType = {
  detail: string;
};

const examQuery = ({ name, type }: { name?: string; type: string }) => {
  return httpClient.get<IAPIResponse<ExamType[]>>(
    PROFILE_API_ENDPOINT.LIVE_EXAM_LIST,
    { params: name ? { name, exam_type: type } : { exam_type: type } },
  );
};

const examApply = (data: ExamApplyType) => {
  return httpClient.post(PROFILE_API_ENDPOINT.EXAM_APPLY, data);
};

const attempt_exam = (data: AttemptExamType) => {
  return httpClient.post(PROFILE_API_ENDPOINT.ATTEMPT_EXAM, data);
};

export const get_admit_card = (id: number) => {
  return httpClient.get<IAPIResponse<AdmitCardUserInfoType>>(
    pathWithTrailingSlash(PROFILE_API_ENDPOINT.COLLECT_ADMIT_CARD, {
      id: id.toString(),
    }),
  );
};

export const useLiveExamList = ({
  name,
  type,
}: {
  name?: string;
  type: 'on' | 'ph';
}) => {
  return useQuery({
    queryKey: [LIVE_EXAM_LIST_KEY, name, type],
    queryFn: () => examQuery({ name, type }),
    select: (response) => response?.data?.data,
  });
};

export const useExamApplyQuery = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: [EXAM_APPLY_KEY],
    mutationFn: examApply,
    onSuccess: (response) => {
      toast.success(response?.data?.message);
      queryClient.invalidateQueries({
        queryKey: [LIVE_EXAM_LIST_KEY],
      });
    },
    onError: (error: HTTPCLIENT_ERROR_TYPE<NonFieldErrorType>) => {
      const message = ErrorMessage.responseError<NonFieldErrorType>(error);
      toast.error(message);
    },
  });
};

// Attempting the exam query
export const useAttemptExamQuery = (
  exam_id: number,
  question_set_id: number,
  admission_test_id: number,
) => {
  const navigate = useNavigate();

  return useMutation({
    mutationKey: [ATTEMPT_EXAM_KEY],
    mutationFn: attempt_exam,
    onSuccess: (response) => {
      const attempt_id = response?.data?.data?.id;
      localStorage.setItem(LOCALSTORAGE_ATTEMPT_KEY, `${attempt_id}`);
      navigate(ROUTES.PROTECTED.generateFullPath('LIVE_EXAM'), {
        state: {
          question_set_id: question_set_id,
          exam_id: exam_id,
          admission_test: admission_test_id,
        },
      });
    },
    onError: (error: HTTPCLIENT_ERROR_TYPE<ExamAttemptedErrorType>) => {
      const message = ErrorMessage.responseError<ExamAttemptedErrorType>(error);
      toast.error(message);
    },
  });
};

const examApplyCancel = (examRequestId: number) => {
  return httpClient.delete(
    pathWithTrailingSlash(PROFILE_API_ENDPOINT.CANCEL_REQUEST, {
      id: examRequestId,
    }),
  );
};

export const useExamApplyCancel = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: [CANCEL_APPLY_REQUEST],
    mutationFn: examApplyCancel,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [LIVE_EXAM_LIST_KEY],
      });
    },
    onError: (error: HTTPCLIENT_ERROR_TYPE<NonFieldErrorType>) => {
      const message = ErrorMessage.responseError<NonFieldErrorType>(error);
      toast.error(message);
    },
  });
};

const reapply = (data: ExamApplyType) => {
  const { exam_request_id, ...rest } = data;
  return httpClient.patch(
    pathWithTrailingSlash(PROFILE_API_ENDPOINT.CANCEL_REQUEST, {
      id: exam_request_id,
    }),
    rest,
  );
};

export const useExamReapply = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: [EXAM_REAPPLY_KEY],
    mutationFn: reapply,
    onSuccess: (response) => {
      toast.success(response?.data?.message);
      queryClient.invalidateQueries({
        queryKey: [LIVE_EXAM_LIST_KEY],
      });
    },
    onError: (error: HTTPCLIENT_ERROR_TYPE<NonFieldErrorType>) => {
      const message = ErrorMessage.responseError<NonFieldErrorType>(error);
      toast.error(message);
    },
  });
};
