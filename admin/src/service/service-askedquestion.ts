import {
  ErrorResponseData,
  responseErrorHandler,
} from "@sikaai/utils/ErrorHandle";
import { useMutation, useQuery, useQueryClient } from "react-query";
import { api, IApiResponse } from "./service-api";
import { httpClient } from "./service-axois";
import { toastSuccess } from "./service-toast";
import { pathWithTrailingSlash } from "@sikaai/translations/getPathWithTrailingSlash";

export interface IAskedQuestion {
  id?: string;
  entity_id?: string;
  ask_text: string;
  answer_text: string | null;
  ask_user: string;
  ask_user_profile_picture?: string;
}

const getAllQuestions = (id: string, type: string) => {
  return httpClient.get<IApiResponse<IAskedQuestion[]>>(
    pathWithTrailingSlash(api.askedQuestion.list, {
      id,
      type,
    })
  );
};

const useGetAllQuestions = ({
  type,
  id,
  enabled = true,
}: {
  type: string;
  id: string;
  enabled: boolean;
}) => {
  return useQuery(
    [api.askedQuestion.list, id, type],
    () => getAllQuestions(id, type),
    {
      enabled,
      select: ({ data }) => data.data,
      onError: (e: ErrorResponseData) => {
        responseErrorHandler(e);
      },
    }
  );
};

const getSinlgeQuestion = (id: string) => {
  return httpClient.get<IApiResponse<IAskedQuestion>>(
    pathWithTrailingSlash(api.askedQuestion.detail, { id })
  );
};

const useGetSingleQuestion = (id: string) => {
  return useQuery([api.askedQuestion.detail, id], () => getSinlgeQuestion(id), {
    select: data => data.data.data,
    enabled: !!id,
  });
};

interface IUpdateFAQ {
  answer_text: string;
  entity_id: string;
  entity_type: string;
}

const updateSingleQuestion = ({
  id,
  data,
}: {
  id: string;
  data: IUpdateFAQ;
}) => {
  return httpClient.patch(
    pathWithTrailingSlash(api.askedQuestion.detail, { id }),
    data
  );
};

const useUpdateSinlgeQuestion = () => {
  const queryClient = useQueryClient();
  return useMutation(updateSingleQuestion, {
    onSuccess: () => {
      queryClient.invalidateQueries([api.askedQuestion.list]);
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const deleteQuestion = (id: string) => {
  return httpClient.delete(
    pathWithTrailingSlash(api.askedQuestion.detail, { id })
  );
};

const useDeleteAskedQuestion = () => {
  const queryClient = useQueryClient();
  return useMutation(deleteQuestion, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.askedQuestion.list);
      toastSuccess("Deleted Successfully");
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

export {
  useDeleteAskedQuestion,
  useUpdateSinlgeQuestion,
  useGetSingleQuestion,
  useGetAllQuestions,
};
