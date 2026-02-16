import {
  ErrorResponseData,
  responseErrorHandler,
} from "@sikaai/utils/ErrorHandle";
import { useMutation, useQuery, useQueryClient } from "react-query";
import { api, SikaaiResponse } from "./service-api";
import { httpClient } from "./service-axois";
import { IPagination } from "./service-pagination";
import { toastSuccess } from "./service-toast";

export interface IForumResponse {
  id: number;
  created_by: number;
  full_name: string;
  total_comments: string;
  created_at: Date;
  title: string;
  tags: number[];
  question_text: string;
  question_image: string;
  is_deleted: boolean;
  is_locked: boolean;
  profile_picture: any;
  is_admin_comment: boolean;
}

const getForum = ({
  page_size,
  page,
  search,
}: {
  search: string;
  page_size: number;
  page: number;
}) => {
  return httpClient.get<SikaaiResponse<IPagination<IForumResponse[]>>>(
    api.forum.get,
    {
      params: {
        search,
        page_size,
        page,
      },
    }
  );
};

const useGetForum = ({
  search,
  page_size,
  page,
}: {
  search: string;
  page_size: number;
  page: number;
}) => {
  return useQuery(
    [api.forum.get, page_size, page, search],
    () =>
      getForum({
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

const getForumById = ({ id }: { id: string }) => {
  return httpClient.get<SikaaiResponse<IForumResponse[]>>(
    api.forum.getById.replace("{id}", id)
  );
};

const useGetForumById = ({ id }: { id: string }) => {
  return useQuery([api.forum.getById, id], () => getForumById({ id }), {
    enabled: !!id,
    select: ({ data }) => data.data[0],
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const deleteForum = (id: string) => {
  return httpClient.delete<SikaaiResponse<IForumResponse[]>>(
    api.forum.delete.replace("{id}", id)
  );
};

const useDeleteForum = () => {
  const queryClient = useQueryClient();
  return useMutation(deleteForum, {
    onSuccess: () => {
      toastSuccess("Forum deleted successfully");
      queryClient.invalidateQueries(api.forum.get);
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

export { useGetForum, useGetForumById, useDeleteForum };
