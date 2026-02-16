import {
  ErrorResponseData,
  responseErrorHandler,
} from "@sikaai/utils/ErrorHandle";
import { useMutation, useQuery, useQueryClient } from "react-query";
import { api, IApiResponse } from "./service-api";
import { httpClient } from "./service-axois";
import { pathWithTrailingSlash } from "@sikaai/translations/getPathWithTrailingSlash";
import { toastSuccess } from "./service-toast";

export interface IRating {
  id?: number;
  academic_rating: string;
  social_life: string;
  infrastructure: string;
  accommodation: string;
  placement: string;
  faculty: string;
  average_rating: string;
  full_name: string;
  user_profile_picture: string;
  entity_id: string;
  entity_type: string;
}

interface IUrlPath {
  type: string;
  rating_id: string;
  id: string;
}

const getAllRating = (id: string, type: string) => {
  return httpClient.get<IApiResponse<IRating[]>>(
    pathWithTrailingSlash(api.rating.list, {
      id,
      type,
    })
  );
};

const useGetAllRating = ({ type, id }: { type: string; id: string }) => {
  return useQuery([api.rating.list, id, type], () => getAllRating(id, type), {
    select: ({ data }) => data.data,
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const deleteRating = (url: IUrlPath) => {
  return httpClient.delete(
    pathWithTrailingSlash(api.rating.delete, { ...url })
  );
};

const useDeleterating = () => {
  const queryClient = useQueryClient();
  return useMutation((data: IUrlPath) => deleteRating(data), {
    onSuccess: () => {
      queryClient.invalidateQueries(api.rating.list);
      toastSuccess("Deleted Successfully");
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

export { useGetAllRating, useDeleterating };
