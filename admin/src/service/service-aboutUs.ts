import { useMutation, useQuery, useQueryClient } from "react-query";
import { IApiResponse, SikaaiResponse, api } from "./service-api";
import { httpClient } from "./service-axois";
import { toFormData } from "@sikaai/utils/FormData";
import { toastSuccess } from "./service-toast";
import {
  ErrorResponseData,
  responseErrorHandler,
} from "@sikaai/utils/ErrorHandle";
import { pathWithTrailingSlash } from "@sikaai/translations/getPathWithTrailingSlash";

export interface IAboutUs {
  id: number | string;
  heading: string;
  sub_heading?: string;
  description: string;
  created_at: string;
}

export interface IAboutUsMedia extends IAboutUs {
  video: string;
}

export type IEditAboutUs = Omit<IAboutUs, "created_at">;

export type IEditAboutUsMedia = Omit<
  IAboutUsMedia,
  "created_at" | "sub_heading" | "video" | "id"
> & {
  video: Blob;
};

const fetchAboutUs = () => {
  return httpClient.get<SikaaiResponse<IAboutUs[]>>(api.about.fetch);
};

const useFetchAboutUs = () => {
  return useQuery([api.about.fetch], fetchAboutUs, {
    select: data => data?.data?.data,
  });
};

const editAboutUs = (editData: IEditAboutUs) => {
  return httpClient.patch(
    api.about.edit.replace("{id}", editData.id?.toString()),
    {
      heading: editData.heading,
      sub_heading: editData.sub_heading,
      description: editData.description,
    }
  );
};

const useEditAboutUs = () => {
  const clientQuery = useQueryClient();
  return useMutation(editAboutUs, {
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
    onSuccess: () => {
      toastSuccess("Updated successfuly");
      clientQuery.invalidateQueries(api.about.fetch);
    },
  });
};

const saveMedia = async (video: IAboutUsMedia) => {
  return httpClient.post(api.about.saveVideo, toFormData(video));
};

const useSaveVideo = () => {
  const clientQuery = useQueryClient();
  return useMutation(saveMedia, {
    onSuccess: () => {
      toastSuccess("video saved");
      clientQuery.invalidateQueries(api.about.fetch);
    },
  });
};

const getVideoData = () => {
  return httpClient.get<SikaaiResponse<IAboutUsMedia[]>>(api.about.get);
};

const useGetVideoData = () => {
  return useQuery([api.about.get], getVideoData, {
    select: ({ data }) => data.data,
  });
};

const updateVideoData = (editVideoData: IEditAboutUsMedia) => {
  return httpClient.patch(api.about.patch, toFormData(editVideoData));
};

const useUpdateVideoData = () => {
  const queryClient = useQueryClient();
  return useMutation(updateVideoData, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.about.get);
      toastSuccess("Update successfully");
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

// About Us CMS

interface IAboutCms {
  id?: number;
  message: string;
  image: string;
  base64_image: string;
  designation: string;
  message_title: string;
  message_sub_title: string;
  message_by: string;
}

const getAboutInfo = (id: string, type: string) => {
  return httpClient.get<IApiResponse<IAboutCms>>(
    pathWithTrailingSlash(api.aboutCMS.detail, {
      id,
      type,
    })
  );
};

const useGetAboutInfo = ({ type, id }: { type: string; id: string }) => {
  return useQuery(
    [api.aboutCMS.detail, id, type],
    () => getAboutInfo(id, type),
    {
      select: ({ data }) => data.data,
      onError: (e: ErrorResponseData) => {
        responseErrorHandler(e);
      },
    }
  );
};

const updateAboutInfo = ({
  id,
  data,
  type,
}: {
  id: string;
  type: string;
  data: Partial<IAboutCms>;
}) => {
  return httpClient.post(
    pathWithTrailingSlash(api.aboutCMS.post, {
      id,
      type,
    }),
    { ...data }
  );
};

const useUpdateAboutInfo = () => {
  const queryClient = useQueryClient();
  return useMutation(updateAboutInfo, {
    onSuccess: () => {
      queryClient.invalidateQueries([api.aboutCMS.detail]);
      toastSuccess("Updated successfully!");
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

export {
  useFetchAboutUs,
  useEditAboutUs,
  useSaveVideo,
  useGetVideoData,
  useUpdateVideoData,
  //CMS
  useGetAboutInfo,
  useUpdateAboutInfo,
};
