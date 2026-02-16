import {
  ErrorResponseData,
  responseErrorHandler,
} from "@sikaai/utils/ErrorHandle";
import { useMutation, useQuery, useQueryClient } from "react-query";
import { api, IApiResponse, SikaaiResponse } from "./service-api";
import { httpClient } from "./service-axois";
import { toastSuccess } from "./service-toast";
import { pathWithTrailingSlash } from "@sikaai/translations/getPathWithTrailingSlash";
export interface LmsExamPatternType {
  id?: string;
  section_name: string;
  number_of_questions: string;
  maximum_marks: string;
  entity_type?: string;
  entity_id?: string;
  is_active?: true;
}

const getExamPattern = ({
  id,
  entityType,
}: {
  id: string;
  entityType: string;
}) => {
  return httpClient.get<SikaaiResponse<LmsExamPatternType[]>>(
    pathWithTrailingSlash(api.examPattern.list, {
      entity_id: id,
      entity_type: entityType,
    })
  );
};

const useGetExamPattern = ({
  id,
  entityType,
}: {
  id: string;
  entityType: string;
}) => {
  return useQuery(
    [api.examPattern.list, id, entityType],
    () => getExamPattern({ id, entityType }),
    {
      select: ({ data }) => data.data,
      onError: (e: ErrorResponseData) => {
        responseErrorHandler(e);
      },
    }
  );
};

const getSingleExamPattern = ({
  id,
  entityId,
  entityType,
}: {
  entityId: string;
  entityType: string;
  id: string;
}) => {
  return httpClient.get<IApiResponse<LmsExamPatternType>>(
    pathWithTrailingSlash(api.examPattern.detail, {
      entity_id: entityId,
      entity_type: entityType,
      id,
    })
  );
};

const useGetSingleExamPattern = ({
  id,
  entityId,
  entityType,
}: {
  entityId: string;
  entityType: string;
  id: string;
}) => {
  return useQuery(
    [api.examPattern.detail, id, entityId, entityType],
    () => getSingleExamPattern({ id, entityId, entityType }),
    {
      select: data => data.data.data,
      enabled: !!id,
    }
  );
};

const updateSingleExamPattern = ({
  id,
  data,
}: {
  id: string;
  data: LmsExamPatternType;
}) => {
  return httpClient.patch(
    pathWithTrailingSlash(api.examPattern.detail, {
      id,
      entity_id: data?.entity_id ?? "",
      entity_type: data?.entity_type ?? "",
    }),
    data
  );
};

const useUpdateSingleExamPattern = () => {
  const queryClient = useQueryClient();
  return useMutation(updateSingleExamPattern, {
    onSuccess: () => {
      queryClient.invalidateQueries([api.examPattern.list]);
      queryClient.invalidateQueries([api.examPattern.detail]);
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const addExamPattern = (
  data: LmsExamPatternType,
  entity: { id: string; type: string }
) => {
  return httpClient.post(
    pathWithTrailingSlash(api.examPattern.post, {
      entity_type: entity.type,
      entity_id: entity.id,
    }),
    { ...data, is_active: true }
  );
};

const useAddExamPattern = (entity: { type: string; id: string }) => {
  const queryClient = useQueryClient();
  return useMutation(
    (data: LmsExamPatternType) => addExamPattern(data, entity),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(api.examPattern.list);
      },
      onError: (e: ErrorResponseData) => {
        responseErrorHandler(e);
      },
    }
  );
};

const deleteSyllabus = ({
  id,
  entityId,
  entityType,
}: {
  id: string;
  entityId: string;
  entityType: string;
}) => {
  return httpClient.delete(
    pathWithTrailingSlash(api.examPattern.detail, {
      id,
      entity_id: entityId,
      entity_type: entityType,
    })
  );
};

const useDeleteExamPattern = () => {
  const queryClient = useQueryClient();
  return useMutation(deleteSyllabus, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.examPattern.list);
      toastSuccess("Deleted Successfully");
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

export {
  useGetExamPattern,
  useGetSingleExamPattern,
  useUpdateSingleExamPattern,
  useAddExamPattern,
  useDeleteExamPattern,
};
