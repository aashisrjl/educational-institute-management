import {
  ErrorResponseData,
  responseErrorHandler,
} from "@sikaai/utils/ErrorHandle";
import { useMutation, useQuery, useQueryClient } from "react-query";
import { api, SikaaiResponse } from "./service-api";
import { httpClient } from "./service-axois";
import { IPagination } from "./service-pagination";

interface IStudentListResult {
  id: number;
  user: number;
  email: string;
  full_name: string;
  address: string;
  profile_picture: any;
  college: any;
  phone_number: string;
  created_at: string;
  active: boolean;
}
export interface IStudentList {
  results: IStudentListResult[];
  count: number;
  page_count: number;
  next: string;
  previous: string;
}

export interface IStatus {
  id: string;
  is_active: boolean;
}

const getStudentList = ({
  page,
  page_size,
  search,
}: {
  page: number;
  page_size: number;
  search: string;
}) => {
  return httpClient.get<SikaaiResponse<IPagination<IStudentListResult[]>>>(
    api.user_management.get,
    {
      params: {
        page,
        page_size,
        search,
        // active,
      },
    }
  );
};

const useGetStudentList = ({
  page,
  page_size,
  search,
}: {
  page: number;
  page_size: number;
  search: string;
}) => {
  return useQuery(
    [api.user_management.get, page, page_size, search],
    () => getStudentList({ page, page_size, search }),
    {
      select: ({ data }) => data.data,
      onError: (e: ErrorResponseData) => {
        responseErrorHandler(e);
      },
    }
  );
};

const updateStatus = (status: IStatus) => {
  return httpClient.patch(
    api.user_management.change_status.patch.replace("{id}", status.id),
    status
  );
};

const useUpdateStatus = () => {
  const queryClient = useQueryClient();
  return useMutation(updateStatus, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.user_management.get);
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};
export { useGetStudentList, useUpdateStatus };
