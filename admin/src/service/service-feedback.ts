import {
  ErrorResponseData,
  responseErrorHandler,
} from "@sikaai/utils/ErrorHandle";
import { useQuery } from "react-query";
import { api, SikaaiResponse } from "./service-api";
import { httpClient } from "./service-axois";
import { IPagination } from "./service-pagination";

export interface IFeedback {
  id: number;
  user: number;
  content: string;
  created_at: string;
  student_profile: StudentProfile;
}

export interface StudentProfile {
  id: number;
  email: string;
  full_name: string;
  address: string;
  phone_number: string;
}

const getFeedback = ({
  search,
  page_size,
  page,
}: {
  search: string;
  page_size: number;
  page: number;
}) => {
  return httpClient.get<SikaaiResponse<IPagination<IFeedback[]>>>(
    api.feedback.get,
    {
      params: {
        search,
        page_size,
        page,
      },
    }
  );
};

const useGetFeedback = ({
  search,
  page_size,
  page,
}: {
  search: string;
  page_size: number;
  page: number;
}) => {
  return useQuery(
    [api.feedback.get, page_size, page, search],
    () =>
      getFeedback({
        search,
        page_size,
        page,
      }),
    {
      select: ({ data }) => data.data,
      onError: (e: ErrorResponseData) => {
        responseErrorHandler(e);
      },
    }
  );
};

const getFeedbackById = (id: string) => () => {
  return httpClient.get<SikaaiResponse<IFeedback[]>>(
    api.feedback.getById.replace("{id}", id)
  );
};

const useGetFeedbackById = (id: string) => {
  return useQuery([api.feedback.getById, id], getFeedbackById(id), {
    enabled: !!id,
    select: ({ data }) => data?.data,
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

export { useGetFeedback, useGetFeedbackById };
