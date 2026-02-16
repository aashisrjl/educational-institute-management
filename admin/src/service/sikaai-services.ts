import {
  ErrorResponseData,
  responseErrorHandler,
} from "@sikaai/utils/ErrorHandle";
import { useMutation, useQuery, useQueryClient } from "react-query";
import {
  api,
  IApiResponse,
  IPaginatedResponse,
  IPaginatedResponseWithData,
  SikaaiResponse,
} from "./service-api";
import { httpClient } from "./service-axois";
import { toastSuccess } from "./service-toast";
import { generatePath } from "react-router-dom";

export interface IServiceReq {
  name: string;
  description: string;
}

export interface IServiceResponse extends IServiceReq {
  id: string;
}

export interface ICourseResponse {
  id: number;
  name: string;
  description: string;
  service: number;
  course_info: ICourseInfo;
  is_active: boolean;
  created_at: string;
}

export interface ICourseInfo {
  deduction_mark: string;
  time_limit: string;
  total_questions: number;
}

const getServices = () => {
  return httpClient.get<SikaaiResponse<IServiceResponse[]>>(api.service.get);
};

const useGetServices = () => {
  return useQuery([api.service.get], getServices, {
    select: ({ data }) => data.data,
    // onError: () => {
    //   toastFail("Failed to fetch services");
    // },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const getServiceById = (id: string) => () => {
  return httpClient.get<SikaaiResponse<IServiceResponse[]>>(
    api.service.getById.replace("{id}", id)
  );
};

const useGetServiceById = (id: string) => {
  return useQuery([api.service.getById, id], getServiceById(id), {
    enabled: !!id,
    select: ({ data }) => data.data[0],
    // onSuccess: () => {
    //   toastSuccess("Fetched service successfuly");
    // },
  });
};

const updateServices = (serviceDetails: IServiceResponse) => {
  return httpClient.patch<SikaaiResponse<IServiceResponse>>(
    api.service.patch.replace("{id}", serviceDetails.id),
    serviceDetails
  );
};

const useUpdateServices = () => {
  const queryClient = useQueryClient();
  return useMutation(updateServices, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.service.get);
      queryClient.invalidateQueries(api.service.getById);

      toastSuccess("Successfuly updated service");
    },
    // onError: () => {
    //   toastFail("Couldnot update the service");
    // },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

// course = subject in UI
const getServiceCourse = (serviceId: string) => {
  return httpClient.get<SikaaiResponse<ICourseResponse[]>>(
    api.service.course.get.replace("{service_id}", serviceId)
  );
};

const useGetServiceCourse = ({ serviceId }: { serviceId: string }) => {
  return useQuery(
    [api.service.course.get, serviceId],
    () => getServiceCourse(serviceId),
    {
      enabled: !!serviceId,
      select: ({ data }) => data?.data,
      // onError: () => {
      //   toastFail("Subjects couldnot be fetched");
      // },
      onError: (e: ErrorResponseData) => {
        responseErrorHandler(e);
      },
    }
  );
};

// Saral Shikya

export interface IUniversityList {
  name: string;
  id: string;
  code: string;
  admission_tests: IAdmissionTest[];
}

export interface IAdmissionTest {
  id: number;
  name: string;
  code: string;
  description: string;
  university: number;
  full_marks: number;
  pass_marks: number;
  is_negative_marking: boolean;
  negative_marking_percentage: number;
}

const IUniversityList = () => {
  return httpClient.get<IPaginatedResponse<IUniversityList[]>>(
    api.universitylist.get + "?page_size=100"
  );
};

const useGetUniversityList = () => {
  return useQuery([api.universitylist.get], IUniversityList, {
    select: ({ data }) => data.results,
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

export interface IAddAdmissionTest {
  name?: string;
  code?: string;
  description?: string;
  university?: number;
  full_marks?: string;
  pass_marks?: string;
  is_negative_marking?: boolean;
  negative_marking_percentage?: string;
  course_id?: number[];
  education_level?: string;
  is_lms?: boolean;
}

const postAdmissionTest = (data: IAddAdmissionTest) => {
  return httpClient.post(api.universitylist.post, data);
};

const usePostAdmission = () => {
  const queryClient = useQueryClient();
  return useMutation(postAdmissionTest, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.universitylist.get);
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const deleteAdmissionTest = (id: string) => {
  return httpClient.delete(generatePath(api.admissionTest.delete, { id }));
};

const useDeleteAdmissionTest = () => {
  const queryClient = useQueryClient();
  return useMutation(deleteAdmissionTest, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.universitylist.get);
      toastSuccess("Deleted Successfully");
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const getSingleAdmission = (id: string) => {
  return httpClient.get<IApiResponse<IAddAdmissionTest>>(
    generatePath(api.admissionTest.getById, { id })
  );
};

const useGetAdmissionTest = (id: string) => {
  return useQuery(
    [api.admissionTest.getById, id],
    () => getSingleAdmission(id),
    {
      select: data => data.data.data,
      enabled: !!id,
    }
  );
};

const updateSingleAdmission = ({
  id,
  data,
}: {
  id: string;
  data: IAddAdmissionTest;
}) => {
  return httpClient.patch(generatePath(api.admissionTest.update, { id }), data);
};

const useUpdateSingleAdmission = (is_lms?: boolean) => {
  const queryClient = useQueryClient();
  return useMutation(updateSingleAdmission, {
    onSuccess: () => {
      is_lms
        ? queryClient.invalidateQueries([api.admissionTest.lmsList])
        : queryClient.invalidateQueries([api.universitylist.get]);
      queryClient.invalidateQueries([api.admissionTest.getById]);
    },
  });
};

const getAllAdmissionTest = () => {
  return httpClient.get<IPaginatedResponseWithData<IAddAdmissionTest[]>>(
    api.admissionTest.getAll + `?page_size=100`
  );
};

const useGetAllAdmissionTest = () => {
  return useQuery([api.admissionTest.getAll], getAllAdmissionTest, {
    select: data => data.data.data.results,
  });
};

const getLmsAdmissionTest = () => {
  return httpClient.get<IApiResponse<IAdmissionTest[]>>(
    api.admissionTest.lmsList
  );
};

const useGetLmsAdmissionTest = () => {
  return useQuery([api.admissionTest.lmsList], getLmsAdmissionTest, {
    select: data => data.data.data,
  });
};

export {
  useGetServices,
  useGetServiceById,
  useUpdateServices,
  useGetUniversityList,
  useGetServiceCourse,
  usePostAdmission,
  useDeleteAdmissionTest,
  useGetAdmissionTest,
  useUpdateSingleAdmission,
  useGetAllAdmissionTest,
  useGetLmsAdmissionTest,
};
