import { useMutation, useQuery, useQueryClient } from "react-query";
import { api, IApiResponse } from "./service-api";
import { httpClient } from "./service-axois";
import { pathWithTrailingSlash } from "@sikaai/translations/getPathWithTrailingSlash";
import {
  ErrorResponseData,
  responseErrorHandler,
} from "@sikaai/utils/ErrorHandle";
import { toastSuccess } from "./service-toast";

export interface IProfileHeader {
  header_code: string;
  status: boolean;
}

const getAllHeaderList = (type: string) => {
  return httpClient.get<IApiResponse<IProfileHeader[]>>(
    pathWithTrailingSlash(api.header.list, {
      type,
    })
  );
};

const useGetHeaders = ({ type }: { type: string }) => {
  return useQuery([api.header.list, type], () => getAllHeaderList(type), {
    select: ({ data }) => data.data,
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const updateHeaderList = ({ data, type }: { data: string[]; type: string }) => {
  return httpClient.post(pathWithTrailingSlash(api.header.list, { type }), {
    headers: [...data],
  });
};

const useUpdateHeaderList = () => {
  const queryClient = useQueryClient();
  return useMutation(updateHeaderList, {
    onSuccess: () => {
      queryClient.invalidateQueries([api.header.list]);
      toastSuccess("Updated successfully!");
    },
    onError: error => {
      responseErrorHandler(error as ErrorResponseData);
    },
  });
};

interface ISiteTitleContent {
  id?: number;
  site_title: string;
  site_content: string;
  header_type?: string;
}

const getSiteTitle = ({
  type,
  id,
  header_type,
}: {
  type: string;
  id: string;
  header_type: string;
}) => {
  return httpClient.get<IApiResponse<ISiteTitleContent>>(
    pathWithTrailingSlash(api.header.siteTitleGet, {
      type,
      id,
      header_type,
    })
  );
};

const useGetSiteContent = (data: {
  type: string;
  id: string;
  header_type: string;
}) => {
  return useQuery(
    [api.header.list, data.type, data.id, data.header_type],
    () => getSiteTitle({ ...data }),
    {
      select: ({ data }) => data.data,
      onError: (e: ErrorResponseData) => {
        responseErrorHandler(e);
      },
    }
  );
};

const updateSiteTitle = ({
  data,
  info,
}: {
  info: {
    type: string;
    id: string;
    header_type: string;
  };
  data: ISiteTitleContent;
}) => {
  return httpClient.post(
    pathWithTrailingSlash(api.header.siteTitleUpdate, { ...info }),
    { ...data }
  );
};

const useUpdateSiteTitle = ({ id, type }: { id: string; type: string }) => {
  const queryClient = useQueryClient();
  return useMutation(updateSiteTitle, {
    onSuccess: () => {
      queryClient.invalidateQueries([api.header.siteTitleGet, type, id]);
      queryClient.invalidateQueries([api.header.list]);
      toastSuccess("Updated successfully!");
    },
    onError: (error: ErrorResponseData) => {
      responseErrorHandler(error);
    },
  });
};

export {
  useGetHeaders,
  useUpdateHeaderList,
  useGetSiteContent,
  useUpdateSiteTitle,
};
