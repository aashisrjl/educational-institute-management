import { pathWithTrailingSlash } from "@sikaai/translations/getPathWithTrailingSlash";
import { api, IApiResponse } from "./service-api";
import { httpClient } from "./service-axois";
import { useMutation, useQuery, useQueryClient } from "react-query";
import { toastSuccess } from "./service-toast";
import {
  ErrorResponseData,
  responseErrorHandler,
} from "@sikaai/utils/ErrorHandle";

export type ClaimStatus = "pending" | "rejected" | "approved";

export interface IClaimRequestDetail {
  id: number;
  full_name: string;
  official_email: string;
  mobile_no: string;
  linked_in_url: string;
  landline_no: string;
  landline_extension: string | null;
  designation: string;
  created_at: string;
  updated_at: string;
  entity_id: number;
  entity_type: string;
  status: ClaimStatus;
  institution_name: string;
  is_claimed: boolean;
}

const getClaimList = ({ entity_type }: { entity_type: string }) => {
  return httpClient.get<IApiResponse<IClaimRequestDetail[]>>(
    pathWithTrailingSlash(api.claimRequest.list, {
      entity_type,
    })
  );
};

const useGetClaimList = ({
  entity_type,
  isDisabled,
}: {
  entity_type: string;
  isDisabled?: boolean;
}) => {
  return useQuery(
    [api.claimRequest.list, entity_type],
    () => getClaimList({ entity_type }),
    {
      select: data => data.data.data,
      enabled: !isDisabled,
    }
  );
};

const getSingleClaim = (id: string) => {
  return httpClient.get<IApiResponse<IClaimRequestDetail>>(
    pathWithTrailingSlash(api.claimRequest.detail, { id })
  );
};

const useGetSingleClaim = (id: string) => {
  return useQuery(
    [api.universitylist.getSingle, id],
    () => getSingleClaim(id),
    {
      select: data => data.data.data,
      enabled: !!id,
    }
  );
};

const deleteClaim = (id: string) => {
  return httpClient.delete(
    pathWithTrailingSlash(api.claimRequest.detail, { id })
  );
};

const useDeleteClaimRequest = () => {
  const queryClient = useQueryClient();
  return useMutation(deleteClaim, {
    onSuccess: () => {
      toastSuccess("Deleted Successfully!");
      queryClient.invalidateQueries(api.claimRequest.list);
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const updateClaimStatus = ({
  status,
  entity_id,
  id,
  entity_type,
}: {
  status: ClaimStatus;
  entity_id?: string;
  entity_type?: string;
  id: string;
}) => {
  return httpClient.patch(
    pathWithTrailingSlash(api.claimRequest.update, { id }),
    {
      status,
      entity_id,
      entity_type,
    }
  );
};

export {
  useGetClaimList,
  useGetSingleClaim,
  useDeleteClaimRequest,
  updateClaimStatus,
};
