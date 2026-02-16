import {
  ErrorResponseData,
  responseErrorHandler,
} from "@sikaai/utils/ErrorHandle";
import { toFormData } from "axios";
import { useMutation, useQuery, useQueryClient } from "react-query";
import { api, SikaaiResponse } from "./service-api";
import { httpClient } from "./service-axois";
import { IPagination } from "./service-pagination";
import { toastSuccess } from "./service-toast";
import { generatePath } from "react-router-dom";

export interface IQuestion {
  parent_id?: number;
  parent_content?: string | null;
  question_text: string;
  question_image_base64?: string;
  subject_question_set_id: number;
  options: IOption[];
  solution?: ISolution;
}

export interface IOption {
  id: number;
  answer_text?: string | null;
  answer_image_base64?: string;
  is_correct: boolean;
}

interface ISolution {
  description?: string | null;
  solution_image_base64?: string | null;
}

// Questionset
export interface IQuestionSetReq {
  subject_id: string;
  name: string;
}

export interface IQuestionSetRes extends IQuestionSetReq {
  id: number;
  question: IQuestionRes[];
}
//  Questionset end

export interface IQuestionSetUpdateReq {
  id: string;
  name: string;
  is_active?: boolean;
}

export interface IBulkUpload {
  subject_set_id: string;
  csv_file: File | null;
}

export interface IExcelTemplate {
  id: number;
  csv_file: string;
}

const getQuestionSet =
  ({
    search,
    subjectId,
    page_size,
    page,
  }: {
    search: string;
    subjectId: string;
    page_size: number;
    page: number;
  }) =>
  () => {
    return httpClient.get<SikaaiResponse<IPagination<IQuestionSetRes[]>>>(
      api.subjects_set.get.replace("{subject_id}", subjectId),
      {
        params: {
          search,
          page,
          page_size,
        },
      }
    );
  };

const useGetQuestionSet = ({
  search,
  subjectId,
  page_size,
  page,
}: {
  search: string;
  subjectId: string;
  page_size: number;
  page: number;
}) => {
  return useQuery(
    [api.subjects_set.get, subjectId, page, page_size, search],
    getQuestionSet({ subjectId, page, page_size, search }),
    {
      select: ({ data }) => data?.data,
      onError: (e: ErrorResponseData) => {
        responseErrorHandler(e);
      },
    }
  );
};

export interface IQuestionDetailsReq {
  id: number;
  parent_id?: number | null;
  parent_content?: string | null;

  question_text: string;
  // question_image: string
  question_image_base64?: string | null;
  // subject: number
  options: IOptionReq[];
  solution?: ISolution;
}

export interface IOptionReq {
  answer_text?: string | null;
  // test this for unkknown//////////////
  answer_image_base64?: string | null;
  is_correct: boolean;
}

export interface ISolutionReq {
  description?: string;
  solution_image_base64?: string;
}

// update question
// Regular expression pattern to match a URL
const pattern = /^(https?|ftp):\/\/[^\s/$.?#].[^\s]*$/;

const updateQuestionSetDetails = (questionSetDetails: IQuestionDetailsReq) => {
  if (!questionSetDetails.question_image_base64) {
    questionSetDetails.question_image_base64 = null;
  } else if (pattern.test(questionSetDetails.question_image_base64)) {
    delete questionSetDetails?.question_image_base64;
  } else {
    questionSetDetails.question_image_base64 =
      questionSetDetails?.question_image_base64?.replace(
        /^data:image\/(png|jpeg|jpg);base64,/,
        ""
      );
  }

  if (questionSetDetails.solution) {
    if (!questionSetDetails.solution?.solution_image_base64) {
      if (questionSetDetails.solution)
        questionSetDetails.solution.solution_image_base64 = null;
    } else if (
      pattern.test(questionSetDetails.solution.solution_image_base64)
    ) {
      delete questionSetDetails.solution.solution_image_base64;
    } else {
      questionSetDetails.solution.solution_image_base64 =
        questionSetDetails?.solution?.solution_image_base64.replace(
          /^data:image\/(png|jpeg|jpg);base64,/,
          ""
        );
    }
  }
  if (!questionSetDetails?.parent_id) {
    delete questionSetDetails?.parent_id;
  }
  const requestPayload = {
    ...questionSetDetails,
    question_text: questionSetDetails?.question_text ?? null,

    options: questionSetDetails.options?.map(item => {
      if (!item?.answer_image_base64) {
        item.answer_image_base64 = null;
      } else if (pattern.test(item.answer_image_base64)) {
        delete item?.answer_image_base64;
      } else {
        item.answer_image_base64 = item.answer_image_base64?.replace(
          /^data:image\/(png|jpeg|jpg);base64,/,
          ""
        );
      }

      return {
        ...item,
        answer_text: item?.answer_text ?? null,
      };
    }),
    // ...(questionSetDetails?.solution && {
    //   solution: {
    //     description: questionSetDetails?.solution?.description ?? null,
    //   },
    // }),
  };

  return httpClient.patch(
    api.question.patch.replace("{id}", questionSetDetails.id.toString()),
    requestPayload
  );
};

const useUpdateQuestionSetDetails = () => {
  const queryClient = useQueryClient();
  return useMutation(updateQuestionSetDetails, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.subjects_set.getById);
    },
  });
};

const createQuestionSet = (questionSetDetails: IQuestionSetReq) => {
  return httpClient.post(
    api.subjects_set.post.replace(
      "{subject_id}",
      questionSetDetails.subject_id
    ),
    questionSetDetails
  );
};

const useCreateQuestionSet = () => {
  const queryClient = useQueryClient();
  return useMutation(createQuestionSet, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.subjects_set.get);
    },
    // onError: () => {
    //   toastFail("Question set creation failed");
    // },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const getQuestion = () => {
  return httpClient.get<SikaaiResponse<IQuestionRes[]>>(api.question.get);
};

const useGetQuestion = () => {
  return useQuery(api.question.get, getQuestion, {
    select: ({ data }) => data.data,
    // onError: () => {
    //   toastFail("Failed to fetch Question");
    // },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const createQuestion = (questionDetails: IQuestion) => {
  const requestPayload = {
    ...questionDetails,
    question_text: questionDetails?.question_text ?? null,
    question_image_base64: questionDetails?.question_image_base64
      ? questionDetails?.question_image_base64.replace(
          /^data:image\/(png|jpeg|jpg);base64,/,
          ""
        )
      : null,
    options: questionDetails.options?.map(item => {
      return {
        ...item,
        answer_image_base64: item?.answer_image_base64
          ? item?.answer_image_base64.replace(
              /^data:image\/(png|jpeg|jpg);base64,/,
              ""
            )
          : null,
        answer_text: item?.answer_text ?? null,
      };
    }),
    ...(questionDetails?.solution && {
      solution: {
        description: questionDetails?.solution?.description ?? null,
        solution_image_base64: questionDetails?.solution?.solution_image_base64
          ? questionDetails?.solution?.solution_image_base64.replace(
              /^data:image\/(png|jpeg|jpg);base64,/,
              ""
            )
          : null,
      },
    }),
  };
  return httpClient.post<SikaaiResponse<IQuestionRes[]>>(
    api.question.post,
    requestPayload
  );
};

const useCreateQuestion = () => {
  const queryClient = useQueryClient();
  return useMutation(createQuestion, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.subjects_set.getById);
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const deleteQuestion = ({ id }: { id: string }) => {
  return httpClient.delete(api.question.delete.replace("{id}", id));
};

const useDeleteQuestion = () => {
  const queryClient = useQueryClient();
  return useMutation(deleteQuestion, {
    onSuccess: () => {
      toastSuccess("Question Deleted successfuly");
      queryClient.invalidateQueries(api.subjects_set.getById);
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

export interface IQuestionRes {
  id: number;
  parent: IParent;
  parent_id: number;
  parent_content: string;
  question_text: string;
  ///////////////////
  // TODO
  //  you have image make different default value for that image
  // make that default value optional
  // but you cannot make it ooptional
  // when you get the response set that value on useeffect default values
  // question_image: string;
  question_image: any;
  subject: number;
  options: IOptionRes[];
  solution: ISolutionRes;
}

export interface IParent {
  id: number;
  // TODO: handle parent content
  parent_content: string;
}
export interface IOptionRes extends IOption {
  id: number;
  // answer_image: string;
  answer_image: any;
}

export interface ISolutionRes extends ISolution {
  id: number;
  // image: string;
  image: any;
}

const getQuestionSetById = ({ id }: { id: string }) => {
  return httpClient.get<SikaaiResponse<IQuestionSetRes[]>>(
    api.subjects_set.getById.replace("{id}", id)
  );
};

const useGetQuestionSetById = ({ id }: { id: string }) => {
  return useQuery(
    [api.subjects_set.getById, id],
    () => getQuestionSetById({ id }),
    {
      enabled: !!id,
      select: ({ data }) => data?.data[0],
      // onError: () => {
      //   toastFail("Couldnot fetch question set");
      // },
      onError: (e: ErrorResponseData) => {
        responseErrorHandler(e);
      },
    }
  );
};

const updateQuestionSet = (questionSetDetails: IQuestionSetUpdateReq) => {
  return httpClient.patch(
    api.subjects_set.patch.replace("{id}", questionSetDetails.id),
    questionSetDetails
  );
};

const useUpdateQuestionSet = () => {
  const queryClient = useQueryClient();
  return useMutation(updateQuestionSet, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.subjects_set.get);
      queryClient.invalidateQueries(api.subjects_set.getById);
      toastSuccess("Question set updated successfuly");
    },
    // onError: () => {
    //   toastFail("Couldnot update Question set");
    // },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const deleteQuestionSet = (id: string) => {
  return httpClient.delete(api.subjects_set.delete.replace("{id}", id));
};

const useDeleteQuestionSet = () => {
  const queryClient = useQueryClient();
  return useMutation(deleteQuestionSet, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.subjects_set.get);
      toastSuccess("Question set deleted successfuly");
      queryClient.invalidateQueries(api.subjects_set.get);
    },
    // onError: () => {
    //   toastFail("Couldnot delete Question Set");
    // },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const bulkUpload = (bulkUploadDetails: IBulkUpload) => {
  return httpClient.post(
    api.question.bulk.post.replace(
      "{subject_set_id}",
      bulkUploadDetails.subject_set_id
    ),
    toFormData({ csv_file: bulkUploadDetails.csv_file })
  );
};

const useBulkUpload = () => {
  const queryClient = useQueryClient();
  return useMutation(bulkUpload, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.subjects_set.get);
      queryClient.invalidateQueries(api.subjects_set.getById);

      toastSuccess("Questions uploaded successfuly");
    },
    // onError: () => {
    //   toastFail("Couldnot upload questions");
    // },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const downloadExcelTemplate = () => {
  return httpClient.get<SikaaiResponse<IExcelTemplate[]>>(
    api.question.bulk.get
  );
};

const useDownloadExcelTemplate = () => {
  return useMutation(downloadExcelTemplate, {
    // toastFail(
    //   error.response?.data.message || "Couldnot download excel template"
    // );
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

// Saral Shikshya Questions
export interface IAddQuestion {
  parent?: string | null;
  question_text: string;
  question_text_latex: string;
  question_images?: (FileList | null | string)[];
  subject?: number;
  section?: number;
  marks: string;
  has_child: boolean;
  question_answer_options: {
    answer_text: string;
    answer_text_latex: string;
    answer_option_images?: (FileList | null | string)[];
    is_correct: boolean;
  }[];
  question_solution?: {
    description: string;
    solution_latex: string;
    uploaded_solution_images?: (FileList | null | string)[];
    solution_images?: {
      id: number;
      solution: number;
      image: string;
    }[];
  };
  question_set_id: number;
}

const addQuestions = (questionDetails: IAddQuestion) => {
  return httpClient.post(api.questions.add, questionDetails);
};

const useAddQuestions = () => {
  const queryClient = useQueryClient();
  return useMutation(addQuestions, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.section.questions);
    },

    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const deleteQuestions = (id: string) => {
  return httpClient.delete(generatePath(api.questions.delete, { id }));
};

const useDeleteQuestions = () => {
  const queryClient = useQueryClient();
  return useMutation(deleteQuestions, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.section.questions);
      toastSuccess("Delete Successfully!");
    },

    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

export interface IGetQuestionDetail {
  parent?: string | null;
  question_text: string;

  question_images: {
    id: number;
    question: number;
    image: string;
  }[];
  subject?: number;
  section: number;
  marks: number;
  has_child: boolean;
  question_answer_options: {
    answer_text: string;
    answer_option_images?: (FileList | null | string)[];
    is_correct: boolean;
  }[];
  question_solution?: {
    description: string;
    uploaded_solution_images?: (FileList | null | string)[];
  };
  question_set_id: number;
}

const getQuestioDetail = (id?: string) => {
  return httpClient.get<IAddQuestion>(
    generatePath(api.questions.delete, { id })
  );
};

const useGetQuestionDetail = (id?: string) => {
  return useQuery([api.questions.delete, id], () => getQuestioDetail(id), {
    enabled: !!id,
    select: data => data.data,
  });
};

const updateQuestions = (
  questionDetails: IAddQuestion & { updateId: string }
) => {
  return httpClient.patch(
    generatePath(api.questions.delete, { id: questionDetails.updateId }),
    questionDetails
  );
};

const useUpdateQuestions = () => {
  const queryClient = useQueryClient();
  return useMutation(updateQuestions, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.section.questions);
      queryClient.invalidateQueries(api.questions.delete);
      toastSuccess("Question Updated Successfully!");
    },

    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const deleteQuestionImage = ({
  id,
  type,
}: {
  type?: "solution_image" | "answer_option_image" | "question_image";
  id?: string;
}) => {
  return httpClient.delete(
    generatePath(api.questions.deleteImage, { type, id })
  );
};

export {
  useGetQuestionSet,
  useCreateQuestionSet,
  useGetQuestionSetById,
  useUpdateQuestionSet,
  useDeleteQuestionSet,
  //
  useUpdateQuestionSetDetails,
  //
  useBulkUpload,
  useDownloadExcelTemplate,
  //
  useCreateQuestion,
  useGetQuestion,
  useDeleteQuestion,
  useAddQuestions,
  useDeleteQuestions,
  useGetQuestionDetail,
  useUpdateQuestions,
  deleteQuestionImage,
};
