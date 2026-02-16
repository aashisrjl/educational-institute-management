import {
  ErrorResponseData,
  responseErrorHandler,
} from "@sikaai/utils/ErrorHandle";
import { useMutation, useQuery, useQueryClient } from "react-query";
import { api, IApiResponse, SikaaiResponse } from "./service-api";
import { httpClient } from "./service-axois";
import { toastSuccess } from "./service-toast";
import { pathWithTrailingSlash } from "@sikaai/translations/getPathWithTrailingSlash";
export interface IFaq {
  id: number;
  question: string;
  answer: string;
  is_active?: boolean;
  sequence_number?: number;
}

export interface ISequence {
  faq_list: FaqList[];
}

export interface FaqList {
  id: number;
  sequence_number: number;
}

const createFaq = (faqs: IFaq) => {
  return httpClient.post(api.faq.post, faqs);
};

const useCreateFaq = () => {
  const queryClient = useQueryClient();
  return useMutation(createFaq, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.faq.get);
      toastSuccess("Faq created");
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const getFaq = () => {
  return httpClient.get<SikaaiResponse<IFaq[]>>(api.faq.get);
};

const useGetFaq = () => {
  return useQuery(api.faq.get, getFaq, {
    select: ({ data }) => data.data,
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const delFaq = (id: string) => {
  return httpClient.delete<SikaaiResponse<IFaq[]>>(
    api.faq.delete.replace("{id}", id)
  );
};

const useDelFaq = () => {
  const queryClient = useQueryClient();
  return useMutation(delFaq, {
    onSuccess: () => {
      toastSuccess("Faq deleted");
      queryClient.invalidateQueries(api.faq.get);
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const getFaqById = (id: string) => () => {
  return httpClient.get<SikaaiResponse<IFaq>>(
    api.faq.getById.replace("{id}", id)
  );
};

const useGetFaqById = (id: string) => {
  return useQuery([api.faq.getById, id], getFaqById(id), {
    select: ({ data }) => data?.data,
    enabled: !!id,
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const updateFaq = (FaqDetails: IFaq) => {
  return httpClient.patch(
    api.faq.patch.replace("{id}", FaqDetails.id.toString()),
    FaqDetails
  );
};

const useUpdateFaq = () => {
  const queryClient = useQueryClient();
  return useMutation(updateFaq, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.faq.get);
      toastSuccess("Faq updated successfully");
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const updateSequenceNumber = (Sequence: ISequence) => {
  return httpClient.patch(api.faq.sequence.patch, Sequence);
};

const useUpdateSequenceNumber = () => {
  const queryClient = useQueryClient();
  return useMutation(updateSequenceNumber, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.faq.get);
    },
  });
};

// Saral Shikhya FAQ

export interface IFAQDetails {
  id?: string;
  question_text: string;
  answer_text: string;
  entity_id?: string;
  entity_type?: string;
}

const getAllFAQ = (id: string, type: string) => {
  return httpClient.get<IApiResponse<IFAQDetails[]>>(
    pathWithTrailingSlash(api.FAQ.list, {
      id,
      type,
    })
  );
};

const useGetAllFAQ = ({ type, id }: { type: string; id: string }) => {
  return useQuery([api.FAQ.list, id, type], () => getAllFAQ(id, type), {
    select: ({ data }) => data.data,
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const getSingleFAQ = (id: string) => {
  return httpClient.get<IApiResponse<IFAQDetails>>(
    pathWithTrailingSlash(api.FAQ.detail, { id })
  );
};

const useGetSinlgeFAQ = (id: string) => {
  return useQuery([api.FAQ.detail, id], () => getSingleFAQ(id), {
    select: data => data.data.data,
    enabled: !!id,
  });
};

const updateSingleFAQ = ({ id, data }: { id: string; data: IFAQDetails }) => {
  return httpClient.patch(pathWithTrailingSlash(api.FAQ.detail, { id }), data);
};

const useUpdateSingleFAQ = () => {
  const queryClient = useQueryClient();
  return useMutation(updateSingleFAQ, {
    onSuccess: () => {
      queryClient.invalidateQueries([api.FAQ.list]);
      queryClient.invalidateQueries([api.FAQ.detail]);
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const addFAQ = (data: IFAQDetails, entity: { type: string; id: string }) => {
  return httpClient.post(
    pathWithTrailingSlash(api.FAQ.post, {
      ...entity,
    }),
    data
  );
};

const useAddFAQ = (entity: { type: string; id: string }) => {
  const queryClient = useQueryClient();
  return useMutation((data: IFAQDetails) => addFAQ(data, entity), {
    onSuccess: () => {
      queryClient.invalidateQueries(api.FAQ.list);
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const deleteFAQ = (id: string) => {
  return httpClient.delete(pathWithTrailingSlash(api.FAQ.detail, { id }));
};

const useDeleteFAQ = () => {
  const queryClient = useQueryClient();
  return useMutation(deleteFAQ, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.FAQ.list);
      toastSuccess("Deleted Successfully");
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

export {
  useGetFaq,
  useCreateFaq,
  useDelFaq,
  useUpdateFaq,
  useGetFaqById,
  useUpdateSequenceNumber,
  // Saral Shikhya
  useGetAllFAQ,
  useGetSinlgeFAQ,
  useUpdateSingleFAQ,
  useAddFAQ,
  useDeleteFAQ,
};
