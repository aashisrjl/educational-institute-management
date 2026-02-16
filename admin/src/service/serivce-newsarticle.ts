import { useMutation, useQuery, useQueryClient } from "react-query";
import { api, IApiResponse } from "./service-api";
import { httpClient } from "./service-axois";
import { pathWithTrailingSlash } from "@sikaai/translations/getPathWithTrailingSlash";
import { toastSuccess } from "./service-toast";
import {
  ErrorResponseData,
  responseErrorHandler,
} from "@sikaai/utils/ErrorHandle";

export interface INewsArticleDetail {
  id?: string;
  title: string;
  type: string;
  description: string;
  status?: boolean;
  entity_id?: string;
  entity_type?: string;
  base64_image?: string;
  images: string;
}

const getAllCollegeNews = (id: string, type: string) => {
  return httpClient.get<IApiResponse<INewsArticleDetail[]>>(
    pathWithTrailingSlash(api.newsArticle.list, {
      id,
      type,
    })
  );
};

const useGetCollegeNews = ({ type, id }: { type: string; id: string }) => {
  return useQuery(
    [api.newsArticle.list, id, type],
    () => getAllCollegeNews(id, type),
    {
      select: ({ data }) => data.data,
      onError: (e: ErrorResponseData) => {
        responseErrorHandler(e);
      },
    }
  );
};

const getSingleNewsDetail = (id: string) => {
  return httpClient.get<IApiResponse<INewsArticleDetail>>(
    pathWithTrailingSlash(api.newsArticle.detail, { news_id: id })
  );
};

const useGetSingleNewsDetail = (id: string) => {
  return useQuery([api.newsArticle.detail, id], () => getSingleNewsDetail(id), {
    select: data => data.data.data,
    enabled: !!id,
  });
};

const updateSinlgeNews = ({
  id,
  data,
}: {
  id: string;
  data: INewsArticleDetail;
}) => {
  return httpClient.patch(
    pathWithTrailingSlash(api.newsArticle.detail, { news_id: id }),
    data
  );
};

const useUpdateSinlgeNews = () => {
  const queryClient = useQueryClient();
  return useMutation(updateSinlgeNews, {
    onSuccess: () => {
      queryClient.invalidateQueries([api.newsArticle.list]);
      queryClient.invalidateQueries([api.newsArticle.detail]);
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const addNews = (
  data: INewsArticleDetail,
  { id, type }: { type: string; id: string }
) => {
  return httpClient.post(
    pathWithTrailingSlash(api.newsArticle.post, {
      id,
      type,
    }),
    data
  );
};

const useAddNewsArticle = ({ type, id }: { type: string; id: string }) => {
  const queryClient = useQueryClient();
  return useMutation(
    (data: INewsArticleDetail) => addNews(data, { type, id }),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(api.newsArticle.list);
      },
      onError: (e: ErrorResponseData) => {
        responseErrorHandler(e);
      },
    }
  );
};

const deleteNewsArticle = (id: string) => {
  return httpClient.delete(
    pathWithTrailingSlash(api.newsArticle.detail, { news_id: id })
  );
};

const useDeleteNews = () => {
  const queryClient = useQueryClient();
  return useMutation(deleteNewsArticle, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.newsArticle.list);
      toastSuccess("Deleted Successfully");
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

export {
  useGetCollegeNews,
  useGetSingleNewsDetail,
  useUpdateSinlgeNews,
  useAddNewsArticle,
  useDeleteNews,
};
