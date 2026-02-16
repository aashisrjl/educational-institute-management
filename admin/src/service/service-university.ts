import { useMutation, useQuery, useQueryClient } from "react-query";
import { api, IApiResponse } from "./service-api";
import { httpClient } from "./service-axois";
import {
  ErrorResponseData,
  responseErrorHandler,
} from "@sikaai/utils/ErrorHandle";
import { generatePath } from "react-router-dom";
import { toastSuccess } from "./service-toast";

export interface IAllUniversityList {
  name: string;
  code: string;
  slug: string;
  university_detail: {
    estd_date: string;
    logo: string;
    website_url: string;
    cover_image: string;
  };
  is_featured: boolean;
}

const getAllUniverisity = (search: string, university_type?: string) => {
  return httpClient.get<IApiResponse<IAllUniversityList[]>>(
    api.universitylist.getAll,
    {
      params: { search, university_type },
    }
  );
};

const useGetAllUniversityList = ({
  enabled,
  search,
  university_type = "master_data",
}: {
  enabled: boolean;
  search: string;
  university_type?: "master_data" | "cms";
}) => {
  return useQuery(
    [api.universitylist.getAll, search],
    () => getAllUniverisity(search, university_type),
    {
      select: ({ data }) => data.data,
      enabled,
      onError: (e: ErrorResponseData) => {
        responseErrorHandler(e);
      },
    }
  );
};

export interface IAddUniveristyList {
  name: string;
  code: string;
  university_detail: {
    estd_date: string;
    logo?: string;
    base64_logo?: string;
    website_url?: string;
    cover_image?: string;
  };
  is_featured?: boolean;
}

const postUniversityList = (data: IAddUniveristyList) => {
  return httpClient.post(api.universitylist.add, { ...data });
};

const useAddUniversityList = () => {
  const queryClient = useQueryClient();
  return useMutation(postUniversityList, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.universitylist.getAll);
      toastSuccess("University adde successfully!");
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const deleteUniversity = (id: string) => {
  return httpClient.delete(generatePath(api.universitylist.delete, { id }));
};

const useDeleteUniversity = () => {
  const queryClient = useQueryClient();
  return useMutation(deleteUniversity, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.universitylist.getAll);
      queryClient.invalidateQueries(api.universitylist.get);
      toastSuccess("Deleted Successfully");
    },
  });
};

const getSingleUniversity = (id: string) => {
  return httpClient.get<IApiResponse<IAddUniveristyList>>(
    generatePath(api.universitylist.getSingle, { id })
  );
};

const useGetSingleUniversity = (id: string) => {
  return useQuery(
    [api.universitylist.getSingle, id],
    () => getSingleUniversity(id),
    {
      select: data => data.data.data,
      enabled: !!id,
    }
  );
};

const updateSingleUniversity = ({
  id,
  data,
}: {
  id: string;
  data: IAddUniveristyList;
}) => {
  return httpClient.patch(generatePath(api.universitylist.getSingle, { id }), {
    ...data,
  });
};

const useUpdateSingleUniversity = () => {
  const queryClient = useQueryClient();
  return useMutation(updateSingleUniversity, {
    onSuccess: () => {
      queryClient.invalidateQueries([api.universitylist.getAll]);
      toastSuccess("University Updated successfully!");
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

// Get Education Level
interface IEducationLevel {
  id: string;
  name: string;
}

const getEducationLevel = () => {
  return httpClient.get<IApiResponse<IEducationLevel[]>>(
    api.universitylist.educationLevel
  );
};

const useGetEdcationLevel = () => {
  return useQuery([api.universitylist.educationLevel], getEducationLevel, {
    select(data) {
      return data.data.data;
    },
  });
};

export {
  useGetAllUniversityList,
  useAddUniversityList,
  useDeleteUniversity,
  useGetSingleUniversity,
  useUpdateSingleUniversity,
  useGetEdcationLevel,
};
