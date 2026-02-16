import {
  ErrorResponseData,
  responseErrorHandler,
} from "@sikaai/utils/ErrorHandle";
import { useQuery, useQueryClient, useMutation } from "react-query";
import { generatePath } from "react-router-dom";
import { api, IApiResponse } from "./service-api";
import { httpClient } from "./service-axois";
import { toastSuccess } from "./service-toast";
import { pathWithTrailingSlash } from "@sikaai/translations/getPathWithTrailingSlash";

export interface IAddSection {
  name: string;
  code: string;
  description: string;
  admission_test: string;
}
export interface ISection extends IAddSection {
  id: string;
}

const getSection = ({
  admission_id,
  questionset_id,
}: {
  admission_id: string;
  questionset_id: string;
}) => {
  return httpClient.get<IApiResponse<ISection[]>>(
    generatePath(api.section.list, { admission_id, questionset_id })
  );
};

const useGetSection = ({
  admission_id,
  questionset_id,
}: {
  admission_id: string;
  questionset_id: string;
}) => {
  return useQuery(
    [api.section.list, admission_id, questionset_id],
    () => getSection({ admission_id, questionset_id }),
    {
      select: data => data.data.data,
      enabled: !!questionset_id && !!admission_id,
    }
  );
};

// Get Section For admisssion Test

const getSectionTest = (admission_id: string) => {
  return httpClient.get<IApiResponse<ISection[]>>(
    generatePath(api.section.listTest, { admission_id })
  );
};

const useGetSectionTest = (admission_id: string) => {
  return useQuery(
    [api.section.list, admission_id],
    () => getSectionTest(admission_id),
    {
      select: data => data.data.data,
      enabled: !!admission_id,
    }
  );
};

const getSingleSection = (id: string) => {
  return httpClient.get<IApiResponse<ISection>>(
    generatePath(api.section.singleDetail, { id })
  );
};

const useGetSectionDetail = (id: string) => {
  return useQuery([api.section.singleDetail, id], () => getSingleSection(id), {
    select: data => data.data.data,
    enabled: !!id,
  });
};

const postSection = (data: IAddSection) => {
  return httpClient.post(api.section.post, data);
};

const usePostSection = () => {
  const queryClient = useQueryClient();
  return useMutation(postSection, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.section.list);
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const updateSectoin = ({ id, data }: { id: string; data: IAddSection }) => {
  return httpClient.patch(generatePath(api.section.singleDetail, { id }), data);
};

const useEditSection = () => {
  const queryClient = useQueryClient();
  return useMutation(updateSectoin, {
    onSuccess: () => {
      queryClient.invalidateQueries([api.section.list]);
      queryClient.invalidateQueries([api.section.singleDetail]);
    },
  });
};

const deleteSection = (id: string) => {
  return httpClient.delete(generatePath(api.section.singleDetail, { id }));
};

const useDeteleSection = () => {
  const queryClient = useQueryClient();
  return useMutation(deleteSection, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.section.list);
      toastSuccess("Deleted Successfully");
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

// Get Questions from question set and section

interface IAnswerOption {
  answer_text: string;
  answer_image: string | null;
  is_correct: boolean;
}

interface IQuestionSolution {
  description: string;
  image: string | null;
}

interface IQuestion {
  id: number;
  parent?: { id: number; question_text: string };
  question_text: string;
  question_image?: string;
  subject?: number;
  section: number;
  marks: string;
  has_child: boolean;
  question_answer_options: IAnswerOption[];
  question_solution: IQuestionSolution;
  children?: {
    id: number;
    question_text: string;
  }[];
}

const getQuestions = (question_set_id: string, section_id: string) => {
  return httpClient.get<IApiResponse<IQuestion[]>>(
    pathWithTrailingSlash(api.section.questions, {
      question_set_id,
      section_id,
    })
  );
};

const useGetQuestionSection = ({
  question_set_id,
  section_id,
}: {
  question_set_id: string;
  section_id: string;
}) => {
  return useQuery(
    [api.section.questions, question_set_id, section_id],
    () => getQuestions(question_set_id, section_id),
    {
      select: data => data.data.data,
      enabled: !!question_set_id && !!section_id,
    }
  );
};

// Get question as per section

interface ISectionQuestion {
  question_text: string;
  id: string;
}

const getSectionQuestion = async ({
  searchText,
  section_id,
  questionset_id,
  has_child,
}: {
  section_id: string;
  searchText: string;
  questionset_id: string;
  has_child: boolean;
}) => {
  const res = await httpClient.get<IApiResponse<ISectionQuestion[]>>(
    generatePath(api.section.questionList, { section_id, questionset_id }) +
      `?has_child=${has_child}&search_text=${searchText}`
  );
  return res.data.data;
};

const useGetSectionQuestion = ({
  section_id,
  searchText,
  questionset_id,
  has_child,
}: {
  section_id: string;
  searchText: string;
  questionset_id: string;
  has_child: boolean;
}) => {
  return useQuery(
    [api.section.questions, section_id, searchText],
    () =>
      getSectionQuestion({ section_id, searchText, questionset_id, has_child }),
    {
      select: data => data,
      enabled: !!section_id,
    }
  );
};

// Add old question to section
interface IOldQuestionAdd {
  question_set: string;
  question: string;
}

const addOldQuestions = (data: IOldQuestionAdd) => {
  return httpClient.post(api.section.addOldQuestion, data);
};

const useAddOldQuestions = () => {
  const queryClient = useQueryClient();
  return useMutation(addOldQuestions, {
    onSuccess: () => {
      queryClient.invalidateQueries([api.section.questions]);
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

export {
  useGetSectionDetail,
  usePostSection,
  useGetSection,
  useEditSection,
  useDeteleSection,
  useGetQuestionSection,
  useGetSectionQuestion,
  getSectionQuestion,
  useAddOldQuestions,
  useGetSectionTest,
};
