import {
  ErrorResponseData,
  responseErrorHandler,
} from "@sikaai/utils/ErrorHandle";
import { useMutation, useQuery, useQueryClient } from "react-query";
import { api, IApiResponse } from "./service-api";
import { httpClient } from "./service-axois";
import { pathWithTrailingSlash } from "@sikaai/translations/getPathWithTrailingSlash";
import { toastSuccess } from "./service-toast";

export interface ISchoolList {
  id: number;
  name: string;
  address: string;
  description: string;
  slug: string;
  school_detail: {
    estd_date?: string;
    logo?: string;
    base64_logo?: string;
    contact_no: string;
    website_url?: string;
    cover_image?: string;
    view_count?: string;
    brochure?: string;
    longitude?: string | null;
    latitude?: string | null;
  };
  is_featured?: boolean;
}

const getSchoolList = (search: string, school_type?: string) => {
  return httpClient.get<IApiResponse<ISchoolList[]>>(api.school.list, {
    params: { search, school_type },
  });
};

const useGetSchoolList = ({
  enabled,
  search,
  school_type = "master_data",
}: {
  enabled?: boolean;
  search: string;
  school_type?: "master_data" | "cms";
}) => {
  return useQuery(
    [api.school.list, search],
    () => getSchoolList(search, school_type),
    {
      enabled,
      select: ({ data }) => data.data,
      onError: (e: ErrorResponseData) => {
        responseErrorHandler(e);
      },
    }
  );
};

const deleteSchool = (id: string) => {
  return httpClient.delete(pathWithTrailingSlash(api.school.detail, { id }));
};

const useDeleteSchool = () => {
  const queryClient = useQueryClient();
  return useMutation(deleteSchool, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.school.list);
      toastSuccess("Deleted Successfully");
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

export interface IAddSchool {
  name: string;
  address: string;
  description: string;
  school_detail: {
    estd_date?: string;
    logo?: string;
    base64_logo?: string;
    contact_no: string;
    website_url?: string;
    cover_image?: string;
    brochure?: string;
    longitude?: string;
    latitude?: string;
  };
  is_featured?: boolean;
}
const postSchoolList = (data: IAddSchool) => {
  return httpClient.post(api.school.list, { ...data });
};

const usePostSchoolList = () => {
  const queryClient = useQueryClient();
  return useMutation(postSchoolList, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.school.list);
      toastSuccess("School added successfully!");
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

type RecursivePartial<T> = {
  [P in keyof T]?: RecursivePartial<T[P]>;
};

const updateSinlgeSchool = ({
  id,
  data,
}: {
  id: string;
  data: RecursivePartial<IAddSchool>;
}) => {
  return httpClient.patch(pathWithTrailingSlash(api.school.detail, { id }), {
    ...data,
  });
};

const useUpdateSingleSchool = () => {
  const queryClient = useQueryClient();
  return useMutation(updateSinlgeSchool, {
    onSuccess: () => {
      queryClient.invalidateQueries([api.school.list]);
      toastSuccess("School Updated successfully!");
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const getSingleSchool = (id: string) => {
  return httpClient.get<IApiResponse<ISchoolList>>(
    pathWithTrailingSlash(api.school.detail, { id })
  );
};

const useGetSingleSchool = ({
  id,
  enabled,
}: {
  id: string;
  enabled?: boolean;
}) => {
  return useQuery([api.school.detail, id], () => getSingleSchool(id), {
    select: data => data.data.data,
    enabled: !!id && enabled,
  });
};

export {
  useGetSchoolList,
  useDeleteSchool,
  usePostSchoolList,
  useGetSingleSchool,
  useUpdateSingleSchool,
};
