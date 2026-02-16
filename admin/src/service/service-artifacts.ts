import { pathWithTrailingSlash } from "@sikaai/translations/getPathWithTrailingSlash";
import {
  ErrorResponseData,
  responseErrorHandler,
} from "@sikaai/utils/ErrorHandle";
import { toFormData } from "axios";
import { useMutation, useQuery, useQueryClient } from "react-query";
import { api, IApiResponse, IPaginatedResponseWithData } from "./service-api";
import { httpClient } from "./service-axois";
import { toastSuccess } from "./service-toast";
export interface ArtifactsType {
  id?: number;
  title: string;
  author?: string;
  file: string;
  url?: string;
  description: string;
  type?: string;
  entity_type?: string;
  entity_id?: number;
}

const getArtifacts = ({
  type,
  id,
  entityType,
  page,
  page_size,
}: {
  type: string;
  id: string;
  entityType: string;
  page: number;
  page_size: number;
}) => {
  return httpClient.get<IPaginatedResponseWithData<ArtifactsType[]>>(
    pathWithTrailingSlash(api.artifacts.list, {
      entity_type: entityType,
    }),
    {
      params: { type, entity_id: id, is_student: "false", page, page_size },
    }
  );
};

const useGetArtifacts = ({
  type,
  id,
  entityType,
  page,
  page_size,
}: {
  type: string;
  id: string;
  entityType: string;
  page: number;
  page_size: number;
}) => {
  return useQuery(
    [api.artifacts.list, type, id, entityType, page, page_size],
    () => getArtifacts({ type, id, entityType, page, page_size }),
    {
      select: ({ data }) => data?.data,
      onError: (e: ErrorResponseData) => {
        responseErrorHandler(e);
      },
    }
  );
};

export interface IArtifactsDetails {
  title?: string;
  author?: string;
  file?: string | File;
  url?: string;
  description?: string;
  type?: string;
  id?: string;
  entity_id?: string;
  entity_type?: string;
  is_active?: boolean;
}

const getSingleArtifacts = ({
  id,
  entityId,
  entityType,
  type,
}: {
  entityId: string;
  entityType: string;
  id: string;
  type: string;
}) => {
  return httpClient.get<IApiResponse<IArtifactsDetails>>(
    pathWithTrailingSlash(api.artifacts.detail, {
      entity_id: entityId,
      entity_type: entityType,
      id,
      type,
    })
  );
};

const useGetSingleArtifacts = ({
  id,
  entityId,
  entityType,
  type,
}: {
  entityId: string;
  entityType: string;
  id: string;
  type: string;
}) => {
  return useQuery(
    [api.artifacts.detail, id, entityId, entityType, type],
    () => getSingleArtifacts({ id, entityId, entityType, type }),
    {
      select: data => data.data.data,
      enabled: !!id,
    }
  );
};

const updateSingleArtifacts = ({
  id,
  data,
}: {
  id: string;
  data: IArtifactsDetails;
}) => {
  return httpClient.patch(
    pathWithTrailingSlash(api.artifacts.detail, {
      id,
      entity_id: data?.entity_id ?? "",
      entity_type: data?.entity_type ?? "",
    }),
    toFormData({
      ...data,
    })
  );
};

const useUpdateSingleArtifacts = () => {
  const queryClient = useQueryClient();
  return useMutation(updateSingleArtifacts, {
    onSuccess: () => {
      queryClient.invalidateQueries([api.artifacts.list]);
      queryClient.invalidateQueries([api.artifacts.detail]);
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const addArtifacts = (
  data: IArtifactsDetails,
  entity: { type: string; entity_id: string; entity_type: string }
) => {
  return httpClient.post(
    pathWithTrailingSlash(api.artifacts.post, {
      ...entity,
    }),
    entity?.type === "video"
      ? { ...data, ...entity }
      : toFormData({
          ...data,
          ...entity,
        }),
    {
      params: { type: entity?.type },
    }
  );
};

const useAddArtifacts = (entity: {
  type: string;
  entity_id: string;
  entity_type: string;
}) => {
  const queryClient = useQueryClient();
  return useMutation((data: IArtifactsDetails) => addArtifacts(data, entity), {
    onSuccess: () => {
      queryClient.invalidateQueries(api.artifacts.list);
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const deleteArtifacts = ({
  id,
  entityId,
  entityType,
  type,
}: {
  id: string;
  entityId: string;
  entityType: string;
  type: string;
}) => {
  return httpClient.delete(
    pathWithTrailingSlash(api.artifacts.detail, {
      id,
      entity_id: entityId,
      entity_type: entityType,
      type,
    })
  );
};

const useDeleteArtifacts = () => {
  const queryClient = useQueryClient();
  return useMutation(deleteArtifacts, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.artifacts.list);
      toastSuccess("Deleted Successfully");
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

export {
  useAddArtifacts,
  useDeleteArtifacts,
  useGetArtifacts,
  useGetSingleArtifacts,
  useUpdateSingleArtifacts,
};
