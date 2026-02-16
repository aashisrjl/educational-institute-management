import {
  ErrorResponseData,
  responseErrorHandler,
} from "@sikaai/utils/ErrorHandle";
import { useMutation, useQuery, useQueryClient } from "react-query";
import { api, IApiResponse, SikaaiResponse } from "./service-api";
import { httpClient } from "./service-axois";
import { toastSuccess } from "./service-toast";
import { generatePath } from "react-router-dom";

export interface ICourseResponse {
  id: number;
  name: string;
  description: string;
  service: number;
}

export interface ICourseResById {
  name: string;
  description: string;
  course_info: ICourseInfo;
}

export type ICourseInfoById = Omit<ICourseInfo, "time_limit_in_seconds">;

export interface ICourseReqById {
  id: string;
  name: string;
  description: string;
  course_info: ICourseInfoById;
}

export interface ICourseInfo {
  deduction_mark: string;
  time_limit: string;
  total_questions: number;
  time_limit_in_seconds: string;
}

const getCourse = (id: string) => () => {
  return httpClient.get<SikaaiResponse<ICourseResponse[]>>(
    api.courses.get.replace("{service_id}", id)
  );
};

const useGetCourse = (id: string) => {
  return useQuery([api.courses.get, id], getCourse(id), {
    select: ({ data }) => data.data,
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const getCourseById = (id: string) => () => {
  return httpClient.get<SikaaiResponse<ICourseResById[]>>(
    api.courses.getById.replace("{id}", id)
  );
};

const useGetCourseById = (id: string) => {
  return useQuery([api.courses.getById, id], getCourseById(id), {
    select: ({ data }) => data.data[0],
    enabled: !!id,
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const updateCourse = (CourseDetails: ICourseReqById) => {
  return httpClient.patch(
    api.courses.patch.replace("{id}", CourseDetails.id),
    CourseDetails
  );
};

const useUpdateCourse = () => {
  const queryClient = useQueryClient();
  return useMutation(updateCourse, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.courses.get);
      queryClient.invalidateQueries(api.courses.getById);
      toastSuccess("Course updated successfuly!");
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

// Saral Shikhya

export interface ICourseList {
  id: number;
  name: string;
  code: number;
  university: number;
  university_name: string;
  description: string;
  is_deleted: boolean;
}

const getCourseList = (search: string, course_type?: string) => {
  return httpClient.get<IApiResponse<ICourseList[]>>(api.course.getAll, {
    params: { search, course_type },
  });
};

const useGetCourseList = ({
  enabled,
  search,
  course_type = "master_data",
}: {
  enabled?: boolean;
  search: string;
  course_type?: "master_data" | "cms" | "lms" | "admission_test";
}) => {
  return useQuery(
    [api.course.getAll, search],
    () => getCourseList(search, course_type),
    {
      enabled,
      select: ({ data }) => data.data,
      onError: (e: ErrorResponseData) => {
        responseErrorHandler(e);
      },
    }
  );
};

const getLmsCourseList = () => {
  return httpClient.get<IApiResponse<ICourseList[]>>(api.course.lmsList, {});
};

const useGetLmsCourseList = () => {
  return useQuery([api.course.lmsList], getLmsCourseList, {
    select: ({ data }) => data.data,
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const deleteCourse = (id: string) => {
  return httpClient.delete(generatePath(api.course.delete, { id }));
};

const useDeleteCourse = () => {
  const queryClient = useQueryClient();
  return useMutation(deleteCourse, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.course.getAll);
      toastSuccess("Deleted Successfully");
    },
  });
};

export interface IAddCourseList {
  name: string;
  code: string;
  university: number;
  description: string;
  base64_cover_image?: string;
  cover_image?: string;
  course_level?: string;
  is_lms?: boolean;
}

const postCourseList = (data: IAddCourseList) => {
  return httpClient.post(api.course.add, { ...data });
};

const usePostCourseList = () => {
  const queryClient = useQueryClient();
  return useMutation(postCourseList, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.course.getAll);
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const updateSingeCourse = ({
  id,
  data,
  course_type,
}: {
  id: string;
  data: IAddCourseList;
  course_type?: string;
}) => {
  return httpClient.patch(
    generatePath(api.course.getSingle, { id }),
    {
      ...data,
    },
    { params: { course_type } }
  );
};

const useUpdateSingleCourse = (is_lms?: boolean) => {
  const queryClient = useQueryClient();
  return useMutation(updateSingeCourse, {
    onSuccess: () => {
      is_lms
        ? queryClient.invalidateQueries([api.course.lmsList])
        : queryClient.invalidateQueries([api.course.getAll]);
      queryClient.invalidateQueries([api.course.getSingle]);
    },
  });
};

const getSingleCourse = (id: string) => {
  return httpClient.get<IApiResponse<IAddCourseList>>(
    generatePath(api.course.getSingle, { id })
  );
};

const useGetSingeCourse = (id: string) => {
  return useQuery([api.course.getSingle, id], () => getSingleCourse(id), {
    select: data => data.data.data,
    enabled: !!id,
  });
};

export {
  useGetCourse,
  useGetCourseById,
  useUpdateCourse,
  useGetCourseList,
  useDeleteCourse,
  usePostCourseList,
  useGetSingeCourse,
  useUpdateSingleCourse,
  useGetLmsCourseList,
};
