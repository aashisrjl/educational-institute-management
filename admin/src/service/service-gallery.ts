import { useMutation, useQuery, useQueryClient } from "react-query";
import { api, IApiResponse } from "./service-api";
import { httpClient } from "./service-axois";
import { pathWithTrailingSlash } from "@sikaai/translations/getPathWithTrailingSlash";
import { toastSuccess } from "./service-toast";
import {
  ErrorResponseData,
  responseErrorHandler,
} from "@sikaai/utils/ErrorHandle";

export interface IGalleryDetail {
  id?: string;
  title: string;
  description: string;
  status?: boolean;
  entity_id?: string;
  entity_type?: string;
  image?: string;
  base64_image?: string;
}

const getAllGallery = (id: string, type: string, search: string) => {
  return httpClient.get<IApiResponse<IGalleryDetail[]>>(
    pathWithTrailingSlash(api.gallery.list, {
      id,
      type,
    }),
    {
      params: { search },
    }
  );
};

const useGetGalleries = ({
  type,
  id,
  search,
}: {
  type: string;
  id: string;
  search: string;
}) => {
  return useQuery(
    [api.gallery.list, id, type, search],
    () => getAllGallery(id, type, search),
    {
      select: ({ data }) => data.data,
      // onError: (e: ErrorResponseData) => {
      //   responseErrorHandler(e);
      // },
    }
  );
};

const getSingleGallery = (id: string) => {
  return httpClient.get<IApiResponse<IGalleryDetail>>(
    pathWithTrailingSlash(api.gallery.detail, { gallery_id: id })
  );
};

const useGetSingleGallery = (id: string) => {
  return useQuery([api.gallery.detail, id], () => getSingleGallery(id), {
    select: data => data.data.data,
    enabled: !!id,
  });
};

const updateSinlgeGallery = ({
  id,
  data,
}: {
  id: string;
  data: IGalleryDetail;
}) => {
  return httpClient.patch(
    pathWithTrailingSlash(api.gallery.detail, { gallery_id: id }),
    data
  );
};

const useUpdateSinlgeGallery = () => {
  const queryClient = useQueryClient();
  return useMutation(updateSinlgeGallery, {
    onSuccess: () => {
      queryClient.invalidateQueries([api.gallery.list]);
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const addGallery = (
  data: IGalleryDetail,
  entity: { type: string; id: string }
) => {
  return httpClient.post(
    pathWithTrailingSlash(api.gallery.post, {
      ...entity,
    }),
    data
  );
};

const useAddGallery = (entity: { type: string; id: string }) => {
  const queryClient = useQueryClient();
  return useMutation((data: IGalleryDetail) => addGallery(data, entity), {
    onSuccess: () => {
      queryClient.invalidateQueries(api.gallery.list);
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const deleteGallery = (id: string) => {
  return httpClient.delete(
    pathWithTrailingSlash(api.gallery.detail, { gallery_id: id })
  );
};

const useDeleteGallery = () => {
  const queryClient = useQueryClient();
  return useMutation(deleteGallery, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.gallery.list);
      toastSuccess("Deleted Successfully");
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

export {
  useGetGalleries,
  useUpdateSinlgeGallery,
  useAddGallery,
  useGetSingleGallery,
  useDeleteGallery,
};
