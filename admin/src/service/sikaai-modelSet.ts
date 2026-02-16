import {
  ErrorResponseData,
  responseErrorHandler,
} from "@sikaai/utils/ErrorHandle";
import { useMutation, useQuery, useQueryClient } from "react-query";
import { api, IApiResponse, SikaaiResponse } from "./service-api";
import { httpClient } from "./service-axois";
import { IPagination } from "./service-pagination";
import { toastSuccess } from "./service-toast";
import { generatePath } from "react-router-dom";

export interface ISubjectSets {
  id: number;
  name: string;
  subjects: Subject[];
}

export interface Subject {
  id: number;
  name: string;
  code: string;
  course: number;
  subject_question_sets: SubjectQuestionSet[];
}

export interface SubjectQuestionSet {
  id: number;
  subject: number;
  name: string;
  is_active: boolean;
  created_at: string;
}

export interface IModalSetReq {
  name: string;
  subject_question_sets: number[];
  // code: string;
  is_archived?: boolean;
  is_active?: boolean;
  courseId: string;
}

export interface IModalSetUpdateReq {
  new_subject_question_sets: number[];
  name: string;
  id: string;
  is_archived?: boolean;
  is_active?: boolean;
  courseId: string;
}

export interface IModalSetRes {
  id: number;
  name: string;
  course: number;
  code: string;
  is_archived: boolean;
  is_active: boolean;
  created_at: string;
}

export interface IModalSetUpdateRes extends IModalSetRes {
  subject_question_sets: SubjectQuestionSet[];
}

export interface SubjectQuestionSet {
  id: number;
  subject: number;
  name: string;
  is_active: boolean;
  created_at: string;
}

const getSubjectSets = (courseId: string) => {
  return httpClient.get<SikaaiResponse<ISubjectSets[]>>(
    api.model_set.subject_set.get.replace("{course_id}", courseId)
  );
};

const useGetSubjectSets = ({ courseId }: { courseId: string }) => {
  return useQuery(
    [api.model_set.subject_set.get, courseId],
    () => getSubjectSets(courseId),
    {
      enabled: !!courseId,
      select: ({ data }) => data?.data?.[0],
    }
  );
};

const createModalSets = (modalSetDetails: IModalSetReq) => {
  const subject_question_sets = modalSetDetails.subject_question_sets.filter(
    (num: number) => num !== 0
  );
  const requestPayload = {
    ...modalSetDetails,
    subject_question_sets: subject_question_sets,
  };
  return httpClient.post(
    api.model_set.post.replace("{course_id}", modalSetDetails.courseId),
    requestPayload
  );
};

const useCreateModalSets = () => {
  const queryClient = useQueryClient();
  return useMutation(createModalSets, {
    onSuccess: () => {
      toastSuccess("Modal Sets created successfully");
      queryClient.invalidateQueries(api.model_set.get);
    },
    // onError: () => {
    //   toastFail("Failed to create Modal Sets");
    // },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const getModalSets = ({
  course_id,
  page_size,
  page,
}: {
  course_id: string;
  page_size: number;
  page: number;
}) => {
  return httpClient.get<SikaaiResponse<IPagination<IModalSetRes[]>>>(
    api.model_set.get.replace("{course_id}", course_id),
    {
      params: {
        page,
        page_size,
      },
    }
  );
};

const useGetModalSets = ({
  course_id,
  page_size,
  page,
}: {
  course_id: string;
  page_size: number;
  page: number;
}) => {
  return useQuery(
    [api.model_set.get, course_id, page, page_size],
    () => getModalSets({ course_id, page, page_size }),
    {
      enabled: !!course_id,
      select: ({ data }) => data?.data,
    }
  );
};

const getModalSetsById = (id: string) => {
  return httpClient.get<SikaaiResponse<IModalSetUpdateRes[]>>(
    api.model_set.getById.replace("{id}", id)
  );
};

const useGetModalSetsById = (id: string) => {
  return useQuery([api.model_set.getById, id], () => getModalSetsById(id), {
    enabled: !!id,
    select: ({ data }) => data?.data?.[0],
    staleTime: 0,
  });
};

const updateModalSets = (modalSetDetails: IModalSetUpdateReq) => {
  return httpClient.patch(
    api.model_set.patch.replace("{id}", modalSetDetails.id),
    modalSetDetails
  );
};

const useUpdateModalSets = () => {
  const queryClient = useQueryClient();
  return useMutation(updateModalSets, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.model_set.get);
      // queryClient.invalidateQueries(api.model_set.getById);
      toastSuccess("Model Set updated successfully");
    },
    // onError: () => {
    //   toastFail("Failed to update modal set");
    // },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const deleteModalSets = (id: string) => {
  return httpClient.delete(api.model_set.delete.replace("{id}", id));
};

const useDeleteModalSets = () => {
  const queryClient = useQueryClient();
  return useMutation(deleteModalSets, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.model_set.get);
      toastSuccess("Modal deleted successfuly");
    },
    // onError: () => {
    //   toastFail("Couldnot delete modal");
    // },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

// Question Set

export interface IAddQuestionSet {
  name: string;
  code: string;
  admission_test: string;
}
export interface IQuestionSet extends IAddQuestionSet {
  id: string;
}

const getQuestionSet = (id: string) => {
  return httpClient.get<IApiResponse<IQuestionSet[]>>(
    generatePath(api.questionSet.get, { id })
  );
};

const useGetQuestionSet = (id: string) => {
  return useQuery([api.questionSet.get, id], () => getQuestionSet(id), {
    select: data => data.data.data,
    enabled: !!id,
  });
};

const getSingleQuestionSet = (id: string) => {
  return httpClient.get<IApiResponse<IQuestionSet>>(
    generatePath(api.questionSet.single, { id })
  );
};

const useGetSetDetail = (id: string) => {
  return useQuery(
    [api.questionSet.single, id],
    () => getSingleQuestionSet(id),
    {
      select: data => data.data.data,
      enabled: !!id,
    }
  );
};

const postQuestionSet = (data: IAddQuestionSet) => {
  return httpClient.post(api.questionSet.post, data);
};

const usePostQuestionSet = () => {
  const queryClient = useQueryClient();
  return useMutation(postQuestionSet, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.questionSet.get);
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const updateQuestionSet = ({
  id,
  data,
}: {
  id: string;
  data: IAddQuestionSet;
}) => {
  return httpClient.patch(generatePath(api.questionSet.update, { id }), data);
};

const useEditQuestionSet = () => {
  const queryClient = useQueryClient();
  return useMutation(updateQuestionSet, {
    onSuccess: () => {
      queryClient.invalidateQueries([api.questionSet.get]);
    },
  });
};

const deleteQuestionSet = (id: string) => {
  return httpClient.delete(generatePath(api.questionSet.delete, { id }));
};

const useDeleteQuestionSet = () => {
  const queryClient = useQueryClient();
  return useMutation(deleteQuestionSet, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.questionSet.get);
      toastSuccess("Deleted");
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const getQuestionSetPerTest = (id: string) => {
  return httpClient.get<IApiResponse<IQuestionSet[]>>(
    generatePath(api.questionSet.perAdmissionTest, { id })
  );
};

const useGetQuestionSetPerTest = ({ id }: { id: string }) => {
  return useQuery(
    [api.questionSet.perAdmissionTest, id],
    () => getQuestionSetPerTest(id),
    {
      select: data => data.data.data,
      enabled: !!id,
    }
  );
};

export {
  useGetSubjectSets,
  //
  useCreateModalSets,
  useGetModalSets,
  useGetModalSetsById,
  useUpdateModalSets,
  useDeleteModalSets,
  usePostQuestionSet,
  useEditQuestionSet,
  useGetQuestionSet,
  useGetSetDetail,
  useDeleteQuestionSet,
  useGetQuestionSetPerTest,
};
