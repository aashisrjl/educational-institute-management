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
export interface LiveClassType {
  id?: number;
  name?: string;
  course_by?: string;
  entity_id?: string;
  entity_type?: string;
  is_active?: boolean;
  description?: string;
}

const getLiveClasses = ({
  id,
  entityType,
  page,
  page_size,
}: {
  id: string;
  entityType: string;
  page: number;
  page_size: number;
}) => {
  return httpClient.get<IPaginatedResponseWithData<LiveClassType[]>>(
    pathWithTrailingSlash(api.liveClass.list, {
      entity_type: entityType,
    }),
    { params: { entity_id: id, is_student: "false", page, page_size } }
  );
};

const useGetLiveClasses = ({
  id,
  entityType,
  page,
  page_size,
}: {
  id: string;
  entityType: string;
  page: number;
  page_size: number;
}) => {
  return useQuery(
    [api.liveClass.list, id, entityType, page, page_size],
    () => getLiveClasses({ id, entityType, page, page_size }),
    {
      select: ({ data }) => data.data,
      onError: (e: ErrorResponseData) => {
        responseErrorHandler(e);
      },
    }
  );
};

const getSingleLiveClass = ({
  id,
  entityId,
  entityType,
}: {
  entityId: string;
  entityType: string;
  id: string;
}) => {
  return httpClient.get<IApiResponse<LiveClassType>>(
    pathWithTrailingSlash(api.liveClass.detail, {
      entity_id: entityId,
      entity_type: entityType,
      id,
    })
  );
};

const useGetSingleLiveClass = ({
  id,
  entityId,
  entityType,
}: {
  entityId: string;
  entityType: string;
  id: string;
}) => {
  return useQuery(
    [api.liveClass.detail, id, entityId, entityType],
    () => getSingleLiveClass({ id, entityId, entityType }),
    {
      select: data => data.data.data,
      enabled: !!id,
    }
  );
};

const updateSingleLiveClass = ({
  id,
  data,
}: {
  id: string;
  data: LiveClassType;
}) => {
  return httpClient.patch(
    pathWithTrailingSlash(api.liveClass.detail, {
      id,
      entity_id: data?.entity_id ?? "",
      entity_type: data?.entity_type ?? "",
    }),
    toFormData({
      ...data,
    })
  );
};

const useUpdateSingleLiveClass = () => {
  const queryClient = useQueryClient();
  return useMutation(updateSingleLiveClass, {
    onSuccess: () => {
      queryClient.invalidateQueries([api.liveClass.list]);
      queryClient.invalidateQueries([api.liveClass.detail]);
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const addLiveClass = (
  data: LiveClassType,
  entity: { entity_id: string; entity_type: string }
) => {
  return httpClient.post(
    pathWithTrailingSlash(api.liveClass.post),
    toFormData({
      ...data,
      ...entity,
      is_active: true,
    })
  );
};

const useAddLiveClass = (entity: {
  entity_id: string;
  entity_type: string;
}) => {
  const queryClient = useQueryClient();
  return useMutation((data: LiveClassType) => addLiveClass(data, entity), {
    onSuccess: () => {
      queryClient.invalidateQueries(api.liveClass.list);
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const deleteLiveClass = ({
  id,
  entityId,
  entityType,
}: {
  id: string;
  entityId: string;
  entityType: string;
}) => {
  return httpClient.delete(
    pathWithTrailingSlash(api.liveClass.detail, {
      id,
      entity_type: entityType,
      entity_id: entityId,
    })
  );
};

const useDeleteLiveClass = () => {
  const queryClient = useQueryClient();
  return useMutation(deleteLiveClass, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.liveClass.list);
      toastSuccess("Deleted Successfully");
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

export {
  useAddLiveClass,
  useDeleteLiveClass,
  useGetLiveClasses,
  useGetSingleLiveClass,
  useUpdateSingleLiveClass,
};
