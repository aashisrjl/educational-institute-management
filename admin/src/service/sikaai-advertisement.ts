import {
  ErrorResponseData,
  responseErrorHandler,
} from "@sikaai/utils/ErrorHandle";
import { useMutation, useQuery, useQueryClient } from "react-query";
import { api, SikaaiResponse } from "./service-api";
import { httpClient } from "./service-axois";
import { IPagination } from "./service-pagination";
import { toastSuccess } from "./service-toast";

export interface IAdvertisementReq {
  name: string;
  ad_type: string;
  description?: string;
  banner?: string | Blob;
  ad_link?: string;
  display_status: boolean;
  page: string[];
}

export interface IAdPlacementPages {
  id: string;
  name: string;
}

export interface IAdvertisementResponse
  extends Omit<IAdvertisementReq, "banner"> {
  id: number;
  banner: string;
}
export interface IAdvertisementUpdate extends IAdvertisementReq {
  id: string;
}

const getAdvertisement = ({
  search,
  page,
  page_size,
  type,
}: {
  search: string;
  type: string;
  page: number;
  page_size: number;
}) => {
  return httpClient.get<SikaaiResponse<IPagination<IAdvertisementResponse[]>>>(
    api.advertisement.get.replace("{type}", type),
    {
      params: {
        search,
        page_size,
        page,
      },
    }
  );
};

const useGetAdvertisement = ({
  search,
  page,
  page_size,
  type,
}: {
  search: string;
  type: string;
  page: number;
  page_size: number;
}) => {
  return useQuery(
    [api.advertisement.get, type, page, page_size, search],
    () => getAdvertisement({ type, page, page_size, search }),
    {
      select: ({ data }) => data?.data,
      onError: (e: ErrorResponseData) => {
        responseErrorHandler(e);
      },
    }
  );
};

const createAdvertisement = (advertisementDetails: IAdvertisementReq) => {
  return httpClient.post(api.advertisement.post, advertisementDetails);
};

const useCreateAdvertisement = () => {
  const queryClient = useQueryClient();
  return useMutation(createAdvertisement, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.advertisement.get);
      toastSuccess("Advertisement created successfuly!");
    },
    //   );
    // },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const getAdvertisementById = (id: string) => {
  return httpClient.get<SikaaiResponse<IAdvertisementResponse[]>>(
    api.advertisement.getById.replace("{id}", id)
  );
};

const useGetAdvertisementById = (id: string) => {
  return useQuery(
    [api.advertisement.getById, id],
    () => getAdvertisementById(id),
    {
      select: ({ data }) => data?.data[0],
      onError: (e: ErrorResponseData) => {
        responseErrorHandler(e);
      },
    }
  );
};

const updateAdvertisement = (advertisementDetails: IAdvertisementUpdate) => {
  return httpClient.patch(
    api.advertisement.patch.replace("{id}", advertisementDetails.id),
    advertisementDetails
  );
};

const useUpdateAdvertisement = () => {
  const queryClient = useQueryClient();
  return useMutation(updateAdvertisement, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.advertisement.get);
      toastSuccess("Advertisement updated Successfully");
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const deleteAdvertisement = ({ id }: { id: string }) => {
  return httpClient.delete(api.advertisement.delete.replace("{id}", id));
};

const useDeleteAdvertisement = () => {
  const queryClient = useQueryClient();
  return useMutation(deleteAdvertisement, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.advertisement.get);
      toastSuccess("Advertisement deleted sucessfully");
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

// TODO: This can be made different file
const getAdPlacementPages = () => {
  return httpClient.get<SikaaiResponse<IAdPlacementPages[]>>(
    api.advertisement.adPlacement.get
  );
};

const useGetAdPlacementPages = () => {
  return useQuery([api.advertisement.adPlacement.get], getAdPlacementPages, {
    select: ({ data }) => data?.data,
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

export {
  useGetAdvertisement,
  useCreateAdvertisement,
  useGetAdvertisementById,
  useUpdateAdvertisement,
  useDeleteAdvertisement,
  useGetAdPlacementPages,
};
