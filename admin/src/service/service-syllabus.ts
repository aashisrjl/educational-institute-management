import { useMutation, useQuery, useQueryClient } from "react-query";
import { api, IApiResponse } from "./service-api";
import { httpClient } from "./service-axois";
import { pathWithTrailingSlash } from "@sikaai/translations/getPathWithTrailingSlash";
import { toastSuccess } from "./service-toast";
import {
  ErrorResponseData,
  responseErrorHandler,
} from "@sikaai/utils/ErrorHandle";

interface IAddSyllabusDetail {
  total_credit_hours: string;
  type: string;
  total_level_count: string;
  course: string;
}

interface ICourseDetail {
  id: number;
  name: string;
  code: string;
  university: number;
  duration: string;
  course_level: number | null;
  examination_type: string | null;
  cover_image: string | null;
  university_name: string;
  description: string;
  is_deleted: boolean;
}

interface ISyllabusDetailItem {
  id: string;
  syllabus_id: number;
  level_no: number;
  subject_name: string;
  subject_code: string;
  credit_hour: number;
}

interface ISyllabusDetail {
  id: string;
  total_credit_hours: string;
  course: number;
  type: string;
  total_level_count: string;
  course_detail: ICourseDetail;
  syllabus_detail: ISyllabusDetailItem[];
}

interface ISingleSyllabusDetail {
  id?: string;
  syllabus?: string;
  level_no: string;
  subject_name: string;
  subject_code: string;
  credit_hour: string;
}

const getAllSyllabus = (id?: string, level_id?: string) => {
  return httpClient.get<IApiResponse<ISingleSyllabusDetail[]>>(
    pathWithTrailingSlash(api.syllabus.levelSyllabus, {
      syllabus_id: id ?? "",
      level_no: level_id ?? "",
    })
  );
};
const useGetSyllabusList = ({
  syllabus_id,
  level_id,
}: {
  syllabus_id?: string;
  level_id?: string;
}) => {
  return useQuery(
    [api.syllabus.levelSyllabus, syllabus_id, level_id],
    () => getAllSyllabus(syllabus_id, level_id),
    {
      select: ({ data }) => data.data,
      enabled: !!syllabus_id,
      onError: (e: ErrorResponseData) => {
        responseErrorHandler(e);
      },
    }
  );
};

const getSyllabusDetail = (id: string) => {
  return httpClient.get<IApiResponse<ISyllabusDetail>>(
    pathWithTrailingSlash(api.syllabus.detail_post, { course_id: id })
  );
};

const useGetSyllabusDetail = (id: string) => {
  return useQuery([api.syllabus.detail, id], () => getSyllabusDetail(id), {
    select: data => data.data.data,
    enabled: !!id,
  });
};

const addSyllabusDetail = ({
  data,
  id,
}: {
  id: string;
  data: IAddSyllabusDetail;
}) => {
  return httpClient.post(
    pathWithTrailingSlash(api.syllabus.detail_post, { course_id: id }),
    data
  );
};

const useAddSyllabusDetail = () => {
  const queryClient = useQueryClient();
  return useMutation(addSyllabusDetail, {
    onSuccess: () => {
      toastSuccess("Syllabus Detail updated successfully!");
      queryClient.invalidateQueries([api.syllabus.detail_post]);
      queryClient.invalidateQueries([api.syllabus.levelSyllabus]);
      queryClient.invalidateQueries([api.syllabus.detail]);
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const getSyllabusListDetail = (id: string) => {
  return httpClient.get<IApiResponse<ISingleSyllabusDetail>>(
    pathWithTrailingSlash(api.syllabus.detail, { id })
  );
};

const useGetSyllabusListDetail = (id: string) => {
  return useQuery([api.syllabus.detail, id], () => getSyllabusListDetail(id), {
    select: data => data.data.data,
    enabled: !!id,
  });
};

const updateListSyllabus = ({
  id,
  data,
}: {
  id: string;
  data: ISingleSyllabusDetail;
}) => {
  return httpClient.patch(
    pathWithTrailingSlash(api.syllabus.detail, { id }),
    data
  );
};

const useUpdateSyllabusDetail = () => {
  const queryClient = useQueryClient();
  return useMutation(updateListSyllabus, {
    onSuccess: () => {
      queryClient.invalidateQueries([api.syllabus.levelSyllabus]);
      queryClient.invalidateQueries([api.syllabus.detail]);

      toastSuccess("Syllabus Update Successfully!");
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const addSyllabusList = ({ data }: { data: ISingleSyllabusDetail }) => {
  return httpClient.post(
    pathWithTrailingSlash(api.syllabus.list, {
      syllabus_id: data?.syllabus ?? "",
    }),
    data
  );
};

const useAddSyllabus = () => {
  const queryClient = useQueryClient();
  return useMutation(addSyllabusList, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.syllabus.list);
      toastSuccess("Syllabus added successfully!");
      queryClient.invalidateQueries([api.syllabus.levelSyllabus]);
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const deleteSyllabus = (id: string) => {
  return httpClient.delete(pathWithTrailingSlash(api.syllabus.detail, { id }));
};

const useDeleteSyllabus = () => {
  const queryClient = useQueryClient();
  return useMutation(deleteSyllabus, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.syllabus.list);
      queryClient.invalidateQueries([api.syllabus.levelSyllabus]);
      toastSuccess("Deleted Successfully");
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

export {
  useGetSyllabusDetail,
  useAddSyllabusDetail,
  useGetSyllabusList,
  useGetSyllabusListDetail,
  useUpdateSyllabusDetail,
  useAddSyllabus,
  useDeleteSyllabus,
};
