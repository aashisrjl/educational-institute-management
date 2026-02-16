import {
  ErrorResponseData,
  responseErrorHandler,
} from "@sikaai/utils/ErrorHandle";
import { useMutation, useQuery, useQueryClient } from "react-query";
import { api, SikaaiResponse } from "./service-api";
import { httpClient } from "./service-axois";
import { IPagination } from "./service-pagination";
import { toastSuccess } from "./service-toast";

export interface IFormResponse {
  id: number;
  service: number;
  user: number;
  phone_number: string;
  content: string;
  created_at: string;
  full_name: string;
  email: string;
  address: string;
  college: string;
}

const getForm =
  ({ id, page, page_size }: { id: string; page: number; page_size: number }) =>
  () => {
    return httpClient.get<SikaaiResponse<IPagination<IFormResponse[]>>>(
      api.form.get.replace("{service_id}", id),
      {
        params: {
          page,
          page_size,
        },
      }
    );
  };

const useGetForm = ({
  id,
  page,
  page_size,
}: {
  id: string;
  page: number;
  page_size: number;
}) => {
  return useQuery(
    [api.form.get, id, page, page_size],
    getForm({ id, page, page_size }),
    {
      enabled: !!id,
      select: ({ data }) => data.data,
      onError: (e: ErrorResponseData) => {
        responseErrorHandler(e);
      },
    }
  );
};

const getFormById =
  ({ id }: { id: string }) =>
  () => {
    return httpClient.get<SikaaiResponse<IFormResponse[]>>(
      api.form.getById.replace("{id}", id)
    );
  };

const useGetFormById = ({ id }: { id: string }) => {
  return useQuery([api.form.get, id], getFormById({ id }), {
    enabled: !!id,
    select: ({ data }) => data?.data?.[0],
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const deleteForm = (id: string) => {
  return httpClient.delete(api.form.delete.replace("{id}", id));
};

const useDeleteForm = () => {
  const queryClient = useQueryClient();
  return useMutation(deleteForm, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.form.get);
      toastSuccess("Form deleted Successfully");
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

export { useGetForm, useGetFormById, useDeleteForm };
