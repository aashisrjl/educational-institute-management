import { useMutation, useQuery, useQueryClient } from "react-query";
import { api, IApiResponse } from "./service-api";
import { httpClient } from "./service-axois";
import { pathWithTrailingSlash } from "@sikaai/translations/getPathWithTrailingSlash";
import { toastSuccess } from "./service-toast";
import {
  ErrorResponseData,
  responseErrorHandler,
} from "@sikaai/utils/ErrorHandle";

export interface ICoursesFeeDetail {
  id?: string;
  title: string;
  type: string;
  description: string;
  status?: boolean;
  entity_id?: string;
  entity_type?: string;
  images: string;
}

interface ICourseFee {
  id: number;
  course_name: string;
  course_description: string;
  course_fee: string;
  college: number;
  course: number;
}

interface IAddCourseFee {
  id?: string;
  course_fee: string;
  college: string;
  course: string;
  slug?: string;
}

const getAllCourses = (id: string, type: string) => {
  return httpClient.get<IApiResponse<ICourseFee[]>>(
    pathWithTrailingSlash(api.coursesFee.list, {
      id,
      type,
    })
  );
};

const useGetCoursesFee = ({ type, id }: { type: string; id: string }) => {
  return useQuery(
    [api.coursesFee.list, id, type],
    () => getAllCourses(id, type),
    {
      select: ({ data }) => data.data,
      // onError: (e: ErrorResponseData) => {
      //   responseErrorHandler(e);
      // },
    }
  );
};

const getSinlgeCourse = (id: string) => {
  return httpClient.get<IApiResponse<IAddCourseFee>>(
    pathWithTrailingSlash(api.coursesFee.getCourseById, { id })
  );
};

const useGetSinlgeCourse = (id: string) => {
  return useQuery(
    [api.coursesFee.getCourseById, id],
    () => getSinlgeCourse(id),
    {
      select: data => data.data.data,
      enabled: !!id,
    }
  );
};

const updateSinlgeCourse = ({
  id,
  data,
}: {
  id: string;
  data: IAddCourseFee;
}) => {
  return httpClient.patch(
    pathWithTrailingSlash(api.coursesFee.getCourseById, { id }),
    data
  );
};

const useUpdateSingleCourse = () => {
  const queryClient = useQueryClient();
  return useMutation(updateSinlgeCourse, {
    onSuccess: () => {
      queryClient.invalidateQueries([api.coursesFee.list]);
      queryClient.invalidateQueries([api.coursesFee.getCourseById]);
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const addCoursesFee = (data: IAddCourseFee) => {
  return httpClient.post(api.coursesFee.post, data);
};

const useAddCoursesFee = () => {
  const queryClient = useQueryClient();
  return useMutation(addCoursesFee, {
    onSuccess: (e: any) => {
      queryClient.invalidateQueries(api.coursesFee.list);
      toastSuccess(e?.data?.message || "Courses & Fee added successfully!");
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const deleteCoursesFee = (id: string) => {
  return httpClient.delete(
    pathWithTrailingSlash(api.coursesFee.getCourseById, { id })
  );
};

const useDeleteCoursesFee = () => {
  const queryClient = useQueryClient();
  return useMutation(deleteCoursesFee, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.coursesFee.list);
      toastSuccess("Deleted Successfully");
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

interface ICourseByCollege {
  id: number;
  name: string;
  code: string;
  university: number;
  duration: number;
  course_level: string;
  examination_type: string;
  cover_image: string;
  university_name: string;
  description: string;
  is_deleted: boolean;
}

const getCourseByCollege = (id: string) => {
  return httpClient.get<IApiResponse<ICourseByCollege[]>>(
    pathWithTrailingSlash(api.coursesFee.getByCollege, {
      college_id: id,
    })
  );
};

const useGetCourseByCollege = ({
  enabled,
  id,
}: {
  enabled: boolean;
  id: string;
}) => {
  return useQuery(
    [api.coursesFee.getByCollege, id],
    () => getCourseByCollege(id),
    {
      select: ({ data }) => data.data,
      enabled,
      onError: (e: ErrorResponseData) => {
        responseErrorHandler(e);
      },
    }
  );
};

export {
  useGetCoursesFee,
  useUpdateSingleCourse,
  useAddCoursesFee,
  useGetSinlgeCourse,
  useDeleteCoursesFee,
  useGetCourseByCollege,
};
