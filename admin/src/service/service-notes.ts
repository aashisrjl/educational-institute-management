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
export interface NotesType {
  id?: string;
  name?: string;
  description?: string;
  entity_type?: string;
  entity_id?: string;
  file?: string | File;
  is_active?: boolean;
}

const getNotes = ({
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
  return httpClient.get<IPaginatedResponseWithData<NotesType[]>>(
    pathWithTrailingSlash(api.notes.list, {
      entity_type: entityType,
    }),
    { params: { entity_id: id, is_student: "false", page, page_size } }
  );
};

const useGetNotes = ({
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
    [api.notes.list, id, entityType, page, page_size],
    () => getNotes({ id, entityType, page, page_size }),
    {
      select: ({ data }) => data.data,
      onError: (e: ErrorResponseData) => {
        responseErrorHandler(e);
      },
    }
  );
};

const getSingleNotes = ({
  id,
  entityId,
  entityType,
}: {
  entityId: string;
  entityType: string;
  id: string;
}) => {
  return httpClient.get<IApiResponse<NotesType>>(
    pathWithTrailingSlash(api.notes.detail, {
      entity_id: entityId,
      entity_type: entityType,
      id,
    })
  );
};

const useGetSingleNote = ({
  id,
  entityId,
  entityType,
}: {
  entityId: string;
  entityType: string;
  id: string;
}) => {
  return useQuery(
    [api.notes.detail, id, entityId, entityType],
    () => getSingleNotes({ id, entityId, entityType }),
    {
      select: data => data.data.data,
      enabled: !!id,
    }
  );
};

const updateSingleNotes = ({ id, data }: { id: string; data: NotesType }) => {
  return httpClient.patch(
    pathWithTrailingSlash(api.notes.detail, {
      id,
      entity_id: data?.entity_id ?? "",
      entity_type: data?.entity_type ?? "",
    }),
    toFormData({
      ...data,
    })
  );
};

const useUpdateSingleNotes = () => {
  const queryClient = useQueryClient();
  return useMutation(updateSingleNotes, {
    onSuccess: () => {
      queryClient.invalidateQueries([api.notes.list]);
      queryClient.invalidateQueries([api.notes.detail]);
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const addNotes = (
  data: NotesType,
  entity: { entity_id: string; entity_type: string }
) => {
  return httpClient.post(
    pathWithTrailingSlash(api.notes.post),
    toFormData({
      ...data,
      ...entity,
      is_active: true,
    })
  );
};

const useAddNotes = (entity: { entity_id: string; entity_type: string }) => {
  const queryClient = useQueryClient();
  return useMutation((data: NotesType) => addNotes(data, entity), {
    onSuccess: () => {
      queryClient.invalidateQueries(api.notes.list);
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const deleteNotes = ({
  id,
  entityId,
  entityType,
}: {
  id: string;
  entityId: string;
  entityType: string;
}) => {
  return httpClient.delete(
    pathWithTrailingSlash(api.notes.detail, {
      id,
      entity_type: entityType,
      entity_id: entityId,
    })
  );
};

const useDeleteNotes = () => {
  const queryClient = useQueryClient();
  return useMutation(deleteNotes, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.notes.list);
      toastSuccess("Deleted Successfully");
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

export {
  useAddNotes,
  useDeleteNotes,
  useGetNotes,
  useGetSingleNote,
  useUpdateSingleNotes,
};
