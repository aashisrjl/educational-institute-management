import {
  ErrorResponseData,
  responseErrorHandler,
} from "@sikaai/utils/ErrorHandle";
import { useMutation, useQuery, useQueryClient } from "react-query";
import { api, SikaaiResponse } from "./service-api";
import { httpClient } from "./service-axois";
import { toastSuccess } from "./service-toast";

export interface IMap {
  id?: number;
  longitude: string;
  latitude: string;
}
export interface IContact {
  id: number;
  heading: string;
  description: string;
  created_at: string;
}

export interface IUpdateContact {
  contact_us_list: IContactList[];
}
export interface IContactList {
  id: number;
  description: string;
}

const getMapLocation = () => {
  return httpClient.get<SikaaiResponse<IMap[]>>(api.map.get);
};

const useGetMapLocation = () => {
  return useQuery([api.map.get], getMapLocation, {
    select: data => data?.data?.data[0],
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const postMapLocation = (location: IMap) => {
  return httpClient.post(api.map.post, location);
};

const usePostMapLocation = () => {
  const queryClient = useQueryClient();
  return useMutation(postMapLocation, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.map.get);
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const getContact = () => {
  return httpClient.get<SikaaiResponse<IContact[]>>(api.contact.get);
};

const useGetContact = () => {
  return useQuery([api.contact.get], getContact, {
    select: ({ data }) => data.data,

    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const updateContact = (contactDetails: IUpdateContact) => {
  return httpClient.patch(api.contact.patch, contactDetails);
};

const useUpdateContact = () => {
  const queryClient = useQueryClient();
  return useMutation(updateContact, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.contact.get);
      toastSuccess("contact updated sucessfully");
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};
const getContactById = (id: string) => () => {
  return httpClient.get<SikaaiResponse<IContact[]>>(
    api.contact.getById.replace("{id}", id)
  );
};

const useGetContactById = (id: string) => {
  return useQuery([api.contact.getById, id], getContactById(id), {
    enabled: !!id,
    select: ({ data }) => data.data[0],
  });
};

export {
  useGetMapLocation,
  usePostMapLocation,
  useUpdateContact,
  useGetContact,
  useGetContactById,
};
