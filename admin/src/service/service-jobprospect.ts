import {
  ErrorResponseData,
  responseErrorHandler,
} from "@sikaai/utils/ErrorHandle";
import { useQuery, useQueryClient, useMutation } from "react-query";
import { generatePath } from "react-router-dom";
import { IApiResponse, api } from "./service-api";
import { httpClient } from "./service-axois";
import { toastSuccess } from "./service-toast";
import { pathWithTrailingSlash } from "@sikaai/translations/getPathWithTrailingSlash";

interface IGetAllCoursesCMS {
  id: number;
  job_name: string;
  course: number;
  description: string;
}

const getAllJobCms = () => {
  return httpClient.get<IApiResponse<IGetAllCoursesCMS[]>>(
    generatePath(api.courseCMS.jobAll)
  );
};

const useGetAllJobCMS = () => {
  return useQuery([api.courseCMS.jobAll], getAllJobCms, {
    select: data => data.data.data,
  });
};

const getJobForCourse = (id: string) => {
  return httpClient.get<IApiResponse<IGetAllCoursesCMS[]>>(
    pathWithTrailingSlash(api.courseCMS.jobAllId, { id })
  );
};

const useGetJobForCourse = (id: string) => {
  return useQuery([api.courseCMS.jobAllId, id], () => getJobForCourse(id), {
    select: data => data.data.data,
  });
};

interface ISingleCourseCMS {
  job_name: string;
  description: string;
  id: string;
}

const getSinlgeJobCMS = (id: string) => {
  return httpClient.get<IApiResponse<ISingleCourseCMS>>(
    generatePath(api.courseCMS.deteletJob, { id })
  );
};

const useGetSingeJobCMS = (id: string) => {
  return useQuery([api.courseCMS.deteletJob, id], () => getSinlgeJobCMS(id), {
    select: data => data.data.data,
    enabled: !!id,
  });
};

interface IAddCourseCMS {
  job_name: string;
  description: string;
  course?: string;
}

const postJobCMS = (data: IAddCourseCMS) => {
  return httpClient.post(api.courseCMS.jobAll, { ...data });
};

const usePostJobCMS = () => {
  const queryClient = useQueryClient();
  return useMutation(postJobCMS, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.courseCMS.jobAllId);
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const updateSingeJobCMS = ({
  id,
  data,
}: {
  id: string;
  data: IAddCourseCMS;
}) => {
  return httpClient.patch(generatePath(api.courseCMS.deteletJob, { id }), {
    ...data,
  });
};

const useUpdateSingleJobCMS = () => {
  const queryClient = useQueryClient();
  return useMutation(updateSingeJobCMS, {
    onSuccess: () => {
      queryClient.invalidateQueries([api.courseCMS.jobAllId]);
      queryClient.invalidateQueries([api.courseCMS.deteletJob]);
    },
  });
};

const deleteJobCMS = (id: string) => {
  return httpClient.delete(generatePath(api.courseCMS.deteletJob, { id }));
};

const useDeleteJobCMS = () => {
  const queryClient = useQueryClient();
  return useMutation(deleteJobCMS, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.courseCMS.jobAllId);
      toastSuccess("Deleted Successfully");
    },
  });
};

// Get Information with code
interface IGetInformationCouserWithCode {
  id: number;
  title: string;
  description: string;
  course: number;
  code: string;
  course_details: {
    id: number;
    name: string;
    code: string;
    university: number;
    university_name: string;
    description: string;
    is_deleted: boolean;
  };
}

type CMSCouseCode = "why_this_course" | "criteria";
const getSingleCourseInfo = ({
  code,
  id,
}: {
  id: string;
  code: CMSCouseCode;
}) => {
  return httpClient.get<IApiResponse<IGetInformationCouserWithCode>>(
    generatePath(api.courseCMS.getWithCode, {
      code,
      course_id: id,
    })
  );
};

const useGetCourseInfoCMS = ({
  code,
  id,
}: {
  id: string;
  code: CMSCouseCode;
}) => {
  return useQuery(
    [api.courseCMS.getWithCode, id, code],
    () => getSingleCourseInfo({ code, id }),
    {
      select: data => data.data.data,
      enabled: !!id,
    }
  );
};

const updateCourseInfo = ({
  code,
  id,
  data,
}: {
  id: string;
  code: CMSCouseCode;
  data: { title: string; description: string };
}) => {
  return httpClient.post(
    generatePath(api.courseCMS.postWithCode, {
      code,
      course_id: id,
    }),
    { ...data }
  );
};

const useUpdateCourseInfo = () => {
  const queryClient = useQueryClient();
  return useMutation(updateCourseInfo, {
    onSuccess: () => {
      queryClient.invalidateQueries([api.courseCMS.postWithCode]);
      toastSuccess("Updated Successfully!");
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

export {
  useGetAllJobCMS,
  useGetSingeJobCMS,
  useUpdateSingleJobCMS,
  usePostJobCMS,
  useDeleteJobCMS,
  useGetCourseInfoCMS,
  useUpdateCourseInfo,
  useGetJobForCourse,
};
