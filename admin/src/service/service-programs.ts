import {
  ErrorResponseData,
  responseErrorHandler,
} from "@sikaai/utils/ErrorHandle";
import { useMutation, useQuery, useQueryClient } from "react-query";
import { api, IApiResponse } from "./service-api";
import { httpClient } from "./service-axois";
import { toastSuccess } from "./service-toast";
import { pathWithTrailingSlash } from "@sikaai/translations/getPathWithTrailingSlash";

export interface IProgramDetail {
  id: number;
  name: string;
  school: number;
  description: string;
}

const getAllProgram = (search: string) => {
  return httpClient.get<IApiResponse<IProgramDetail[]>>(
    pathWithTrailingSlash(api.program.list),
    {
      params: { search },
    }
  );
};

const useGetAllPrograms = (search: string) => {
  return useQuery([api.program.list, search], () => getAllProgram(search), {
    select: ({ data }) => data.data,
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const getSchoolListProgram = (search: string, id: string) => {
  return httpClient.get<IApiResponse<IProgramDetail[]>>(
    pathWithTrailingSlash(api.program.idList, { id }),
    {
      params: { search },
    }
  );
};

const useGetSchoolListProgram = (search: string, id: string) => {
  return useQuery(
    [api.program.idList, search, id],
    () => getSchoolListProgram(search, id),
    {
      select: ({ data }) => data.data,
      onError: (e: ErrorResponseData) => {
        responseErrorHandler(e);
      },
    }
  );
};

const getSingleProgram = (id: string) => {
  return httpClient.get<IApiResponse<IProgramDetail>>(
    pathWithTrailingSlash(api.program.detail, { id })
  );
};

const useGetSingleProgram = (id: string) => {
  return useQuery([api.program.detail, id], () => getSingleProgram(id), {
    select: data => data.data.data,
    enabled: !!id,
  });
};

interface IUpdateProgram {
  name: string;
  description: string;
  school?: string;
}

const updateSinlgeProgram = ({
  id,
  data,
}: {
  id: string;
  data: IUpdateProgram;
}) => {
  return httpClient.patch(
    pathWithTrailingSlash(api.program.detail, { id }),
    data
  );
};

const useUpdateSingleProgram = () => {
  const queryClient = useQueryClient();
  return useMutation(updateSinlgeProgram, {
    onSuccess: () => {
      queryClient.invalidateQueries([api.program.idList]);
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const deleteProgram = (id: string) => {
  return httpClient.delete(pathWithTrailingSlash(api.program.detail, { id }));
};

const useDeleteProgram = () => {
  const queryClient = useQueryClient();
  return useMutation(deleteProgram, {
    onSuccess: () => {
      queryClient.invalidateQueries([api.program.idList]);
      toastSuccess("Deleted Successfully");
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const addProgram = (data: IUpdateProgram) => {
  return httpClient.post(api.program.list, data);
};

const useAddProgram = () => {
  const queryClient = useQueryClient();
  return useMutation(addProgram, {
    onSuccess: () => {
      queryClient.invalidateQueries([api.program.idList]);
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

export {
  useDeleteProgram,
  useUpdateSingleProgram,
  useGetSingleProgram,
  useGetAllPrograms,
  useAddProgram,
  useGetSchoolListProgram,
};
