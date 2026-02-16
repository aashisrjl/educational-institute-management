import {
  ASK_QUESTION,
  ASK_QUESTION_LIST,
} from '@eduPlatform/constants/queryKeys';
import { httpClient } from '@eduPlatform/lib';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { INSTITUTION_API_ENDPOINTS } from '../../api';
import { AskQuestionType, QuestionAnswerType } from '../../types';
import toast from 'react-hot-toast';
import {
  HTTPCLIENT_ERROR_TYPE,
  NonFieldErrorType,
} from '@eduPlatform/lib/types';
import { ErrorMessage } from '@eduPlatform/utility/error';
import { IAPIResponse } from '@eduPlatform/types';
import { pathWithTrailingSlash } from '@eduPlatform/utility/generateRoutes';

const askQuestion = (data: AskQuestionType) => {
  const { ask_text, slug, entity_type } = data;
  return httpClient.post(
    pathWithTrailingSlash(INSTITUTION_API_ENDPOINTS.QUESTION_ANSWER, {
      entity_id: slug,
      entity_type,
    }),
    { ask_text },
  );
};
const getQuestionAnswerList = (slug: string, entity_type: string) => {
  return httpClient.get<IAPIResponse<QuestionAnswerType[]>>(
    pathWithTrailingSlash(INSTITUTION_API_ENDPOINTS.QUESTION_ANSWER, {
      entity_id: slug,
      entity_type,
    }),
  );
};

export const useAskQuestionQuery = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: [ASK_QUESTION],
    mutationFn: askQuestion,
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [ASK_QUESTION_LIST],
      });
      queryClient.invalidateQueries({
        queryKey: [INSTITUTION_API_ENDPOINTS.LATEST_QUESTION_ANSWER],
      });
      toast.success(response?.data?.message);
    },
    onError: (error: HTTPCLIENT_ERROR_TYPE<NonFieldErrorType>) => {
      const message = ErrorMessage.responseError(error);
      toast.error(message);
    },
  });
};

export const useQuestionAnswerList = (slug: string, entity_type: string) => {
  return useQuery({
    queryKey: [ASK_QUESTION_LIST, slug, entity_type],
    queryFn: () => getQuestionAnswerList(slug, entity_type),
    select: (response) => response?.data?.data,
  });
};

const getLatestAskQuestion = ({
  entity_type,
  slug,
}: {
  entity_type: string;
  slug: string;
}) => {
  return httpClient.get<IAPIResponse<QuestionAnswerType[]>>(
    pathWithTrailingSlash(INSTITUTION_API_ENDPOINTS.LATEST_QUESTION_ANSWER, {
      entity_type,
      slug,
    }),
  );
};

export const useGetLatestAskQuestion = ({
  type,
  slug,
  disabled,
}: {
  type: string;
  slug: string;
  disabled?: boolean;
}) => {
  return useQuery({
    queryKey: [INSTITUTION_API_ENDPOINTS.LATEST_QUESTION_ANSWER, type, slug],
    queryFn: () => getLatestAskQuestion({ entity_type: type, slug }),
    select: (response) => response?.data?.data,
    enabled: !!type && !!slug && !disabled,
  });
};
