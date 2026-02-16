import {
  ErrorResponseData,
  responseErrorHandler,
} from "@sikaai/utils/ErrorHandle";
import { useMutation, useQuery, useQueryClient } from "react-query";
import { api, IApiResponse } from "./service-api";
import { httpClient } from "./service-axois";
import { toastSuccess } from "./service-toast";
import { pathWithTrailingSlash } from "@sikaai/translations/getPathWithTrailingSlash";

export interface IAdmissionDetail {
  id: number;
  class_name: string;
  GPA: string;
  minimum_subject_grades: string;
}

const getAllAdmission = (search: string) => {
  return httpClient.get<IApiResponse<IAdmissionDetail[]>>(
    pathWithTrailingSlash(api.admission.list),
    { params: { search } }
  );
};

const useGetAllAdmission = (search: string) => {
  return useQuery([api.admission.list, search], () => getAllAdmission(search), {
    select: ({ data }) => data.data,
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const getSchoolListAdmission = (search: string, id: string) => {
  return httpClient.get<IApiResponse<IAdmissionDetail[]>>(
    pathWithTrailingSlash(api.admission.idList, { id }),
    { params: { search } }
  );
};

const useGetSchoolListAdmission = (search: string, id: string) => {
  return useQuery(
    [api.admission.idList, search, id],
    () => getSchoolListAdmission(search, id),
    {
      select: ({ data }) => data.data,
      onError: (e: ErrorResponseData) => {
        responseErrorHandler(e);
      },
    }
  );
};

const getSingleAdmission = (id: string) => {
  return httpClient.get<IApiResponse<IAdmissionDetail>>(
    pathWithTrailingSlash(api.admission.detail, { id })
  );
};

const useGetSingleAdmission = (id: string) => {
  return useQuery([api.admission.detail, id], () => getSingleAdmission(id), {
    select: data => data.data.data,
    enabled: !!id,
  });
};

interface IUpdateAdmission {
  class_name: string;
  GPA: string;
  minimum_subject_grades: string;
  school?: string;
}

const updateSingleAdmission = ({
  id,
  data,
}: {
  id: string;
  data: IUpdateAdmission;
}) => {
  return httpClient.patch(
    pathWithTrailingSlash(api.admission.detail, { id }),
    data
  );
};

const useUpdateSingleAdmission = () => {
  const queryClient = useQueryClient();
  return useMutation(updateSingleAdmission, {
    onSuccess: () => {
      queryClient.invalidateQueries([api.admission.list]);
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const deleteAdmission = (id: string) => {
  return httpClient.delete(pathWithTrailingSlash(api.admission.detail, { id }));
};

const useDeleteAdmission = () => {
  const queryClient = useQueryClient();
  return useMutation(deleteAdmission, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.admission.list);
      toastSuccess("Deleted Successfully");
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const addAdmission = (data: IUpdateAdmission) => {
  return httpClient.post(api.admission.list, data);
};

const useAddAdmission = () => {
  const queryClient = useQueryClient();
  return useMutation(addAdmission, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.admission.list);
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

export {
  useDeleteAdmission,
  useUpdateSingleAdmission,
  useGetSingleAdmission,
  useGetAllAdmission,
  useAddAdmission,
  useGetSchoolListAdmission,
};
