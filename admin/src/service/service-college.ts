import {
  ErrorResponseData,
  responseErrorHandler,
} from "@sikaai/utils/ErrorHandle";
import { useMutation, useQuery, useQueryClient } from "react-query";
import { api, IApiResponse } from "./service-api";
import { httpClient } from "./service-axois";
import { generatePath } from "react-router-dom";
import { toastSuccess } from "./service-toast";

export interface ICollegeList {
  id: number;
  name: string;
  address: string;
  description: string;
  slug: string;
  universities: { name: string; id: string }[];
  college_detail: {
    estd_date: string;
    logo?: string;
    contact_no: string;
    website_url?: string;
    about_us: string;
    cover_image?: string;
    view_count?: string;
    brochure?: string;
  };
}

const getCollegeList = (search: string, college_type?: string) => {
  return httpClient.get<IApiResponse<ICollegeList[]>>(api.college.list, {
    params: { search, college_type },
  });
};

const useGetCollegeList = ({
  enabled,
  search,
  college_type = "master_data",
}: {
  enabled?: boolean;
  search: string;
  college_type?: "master_data" | "cms";
}) => {
  return useQuery(
    [api.college.list, search],
    () => getCollegeList(search, college_type),
    {
      enabled,
      select: ({ data }) => data.data,
      onError: (e: ErrorResponseData) => {
        responseErrorHandler(e);
      },
    }
  );
};

const deleteCollege = (id: string) => {
  return httpClient.delete(generatePath(api.college.delete, { id }));
};

const useDeleteCollege = () => {
  const queryClient = useQueryClient();
  return useMutation(deleteCollege, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.college.list);
      toastSuccess("Deleted Successfully");
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

export interface IAddCollegeList {
  name?: string;
  address?: string;
  description?: string;
  university?: number[];
  universities?: { name: string; id: string }[];
  college_detail: {
    estd_date?: string;
    logo?: string;
    contact_no?: string;
    website_url?: string;
    about_us?: string;
    cover_image?: string;
    base64_cover_image?: string;
    base64_logo?: string;
    view_count?: string;
    brochure?: string;
    latitude?: string;
    longitude?: string;
  };
}

const postCollegeList = (data: IAddCollegeList) => {
  return httpClient.post(api.college.add, { ...data });
};

const usePostCollegeList = () => {
  const queryClient = useQueryClient();
  return useMutation(postCollegeList, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.college.list);
      toastSuccess("College added successfully!");
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const updateSingleCollege = ({
  id,
  data,
}: {
  id: string;
  data: IAddCollegeList;
}) => {
  return httpClient.patch(generatePath(api.college.update, { id }), {
    ...data,
  });
};

const useUpdateSingleCollege = () => {
  const queryClient = useQueryClient();
  return useMutation(updateSingleCollege, {
    onSuccess: () => {
      queryClient.invalidateQueries([api.college.list]);
      toastSuccess("College edited successfully!");
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

export interface ISingleCollege {
  name: string;
  address: string;
  description: string;
  universities: { name: string; id: string }[];
  is_featured: boolean;
  college_detail: {
    estd_date: string;
    logo?: string;
    contact_no: string;
    website_url?: string;
    about_us: string;
    cover_image?: string;
    view_count?: string;
    brochure?: string;
    latitude?: string;
    longitude?: string;
  };
}

const getSingleCollege = (id: string) => {
  return httpClient.get<IApiResponse<ISingleCollege>>(
    generatePath(api.college.update, { id })
  );
};

const useGetSingleCollege = ({
  id,
  enabled = true,
}: {
  id: string;
  enabled?: boolean;
}) => {
  return useQuery([api.college.update, id], () => getSingleCollege(id), {
    select: data => data.data.data,
    enabled: !!id && enabled,
  });
};

export {
  useGetCollegeList,
  useDeleteCollege,
  usePostCollegeList,
  useGetSingleCollege,
  useUpdateSingleCollege,
};
