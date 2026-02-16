import {
  ErrorResponseData,
  responseErrorHandler,
} from "@sikaai/utils/ErrorHandle";
import { useMutation, useQuery, useQueryClient } from "react-query";
import { api, IApiResponse, SikaaiResponse } from "./service-api";
import { httpClient } from "./service-axois";
import { toastSuccess } from "./service-toast";
import { pathWithTrailingSlash } from "@sikaai/translations/getPathWithTrailingSlash";
export interface SectionTopicsType {
  id?: string;
  topic_name: string;
  exam_pattern: string;
  is_active?: boolean;
}

const getSectionTopics = ({ id }: { id: string }) => {
  return httpClient.get<SikaaiResponse<SectionTopicsType[]>>(
    pathWithTrailingSlash(api.sectionTopic.list, {
      section_syllabus_id: id,
    })
  );
};

const useGetSectionTopics = ({ id }: { id: string }) => {
  return useQuery([api.sectionTopic.list, id], () => getSectionTopics({ id }), {
    select: ({ data }) => data.data,
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const getSingleSectionTopic = ({ id }: { id: string }) => {
  return httpClient.get<IApiResponse<SectionTopicsType>>(
    pathWithTrailingSlash(api.sectionTopic.detail, {
      id,
    })
  );
};

const useGetSingleSectionTopic = ({ id }: { id: string }) => {
  return useQuery(
    [api.sectionTopic.detail, id],
    () => getSingleSectionTopic({ id }),
    {
      select: data => data.data.data,
      enabled: !!id,
    }
  );
};

const updateSingleSectionTopic = ({
  id,
  data,
}: {
  id: string;
  data: SectionTopicsType;
}) => {
  return httpClient.patch(
    pathWithTrailingSlash(api.sectionTopic.detail, {
      id,
    }),
    data
  );
};

const useUpdateSingleSectionTopic = () => {
  const queryClient = useQueryClient();
  return useMutation(updateSingleSectionTopic, {
    onSuccess: () => {
      queryClient.invalidateQueries([api.sectionTopic.list]);
      queryClient.invalidateQueries([api.sectionTopic.detail]);
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const addSectionTopic = (data: SectionTopicsType) => {
  return httpClient.post(api.sectionTopic.post, { ...data });
};

const useAddSectionTopic = () => {
  const queryClient = useQueryClient();
  return useMutation(addSectionTopic, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.sectionTopic.list);
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const deleteSectionTopic = ({ id }: { id: string }) => {
  return httpClient.delete(
    pathWithTrailingSlash(api.sectionTopic.detail, {
      id,
    })
  );
};

const useDeleteSectionTopic = () => {
  const queryClient = useQueryClient();
  return useMutation(deleteSectionTopic, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.sectionTopic.list);
      toastSuccess("Deleted Successfully");
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

export {
  useGetSectionTopics,
  useGetSingleSectionTopic,
  useUpdateSingleSectionTopic,
  useAddSectionTopic,
  useDeleteSectionTopic,
};
