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
import { toFormData } from "axios";

export interface IAddExam {
  name: string;
  date: string;
  start_time: string;
  end_time: string;
  admission_test: number;
  type: string;
  exam_center: number;
  is_real_time_result: boolean;
  scheduled_result_time?: string;
  question_set_id: number;
  batch_no: string;
  instructions?: string;
  exam_sets: {
    exam: number;
    question_set: number;
  }[];
}
export interface IExamDetail extends IAddExam {
  id: string;
}

const getExams = (search: string) => {
  return httpClient.get<IApiResponse<IExamDetail[]>>(api.exams.list, {
    params: { search },
  });
};
const useGetExams = (search: string) => {
  return useQuery([api.exams.list, search], () => getExams(search), {
    select: data => data.data.data,
  });
};

const getUpcominExam = (search: string) => {
  return httpClient.get<IApiResponse<IExamDetail[]>>(api.exams.upcoming, {
    params: { search },
  });
};
const useGetUpcomingExam = (search: string) => {
  return useQuery([api.exams.upcoming, search], () => getUpcominExam(search), {
    select: data => data.data.data,
  });
};

const getSingleExam = (id: string) => {
  return httpClient.get<
    IApiResponse<
      IExamDetail & { admission_test_details: { id: number; name: string } }
    >
  >(generatePath(api.exams.singleDetail, { exam_id: id }));
};

const useGetSingleExam = (id: string) => {
  return useQuery([api.exams.singleDetail, id], () => getSingleExam(id), {
    select: data => data.data.data,
    enabled: !!id,
  });
};

const postExam = (data: IAddExam) => {
  return httpClient.post(api.exams.list, data);
};

const usePostExam = () => {
  const queryClient = useQueryClient();
  return useMutation(postExam, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.exams.list);
      toastSuccess("Exam created successfully!");
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const updateExam = ({ id, data }: { id: string; data: IAddExam }) => {
  return httpClient.patch(
    generatePath(api.exams.singleDetail, { exam_id: id }),
    data
  );
};

const useEditExam = () => {
  const queryClient = useQueryClient();
  return useMutation(updateExam, {
    onSuccess: () => {
      queryClient.invalidateQueries([api.exams.list]);
      queryClient.invalidateQueries([api.exams.singleDetail]);
    },
  });
};

const deleteExam = (id: string) => {
  return httpClient.delete(
    generatePath(api.exams.singleDetail, { exam_id: id })
  );
};

const useDeleteExam = () => {
  const queryClient = useQueryClient();
  return useMutation(deleteExam, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.exams.list);
      toastSuccess("Deleted Successfully");
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

interface IExamResult {
  id: string;
  name: string;
  scheduled_result_time?: string;
  number_of_students: number;
  exam_date: string;
  type: string;
}

const getExamResult = (is_published: boolean, search: string) => {
  return httpClient.get<IApiResponse<IExamResult[]>>(api.exams.result, {
    params: {
      is_published,
      search,
    },
  });
};
const useGetExamResults = ({
  is_published,
  search,
}: {
  is_published: boolean;
  search: string;
}) => {
  return useQuery(
    [api.exams.result, is_published, search],
    () => getExamResult(is_published, search),
    {
      select: data => data.data.data,
    }
  );
};

// Exam Center

export interface IAllExamCenter {
  id: number;
  name: string;
  code: string;
  address: string;
}

const getAllExamCenter = (search: string) => {
  return httpClient.get<IApiResponse<IAllExamCenter[]>>(api.examCenter.list, {
    params: { search },
  });
};

const useGetAllExamCenter = ({
  enabled,
  search,
}: {
  enabled: boolean;
  search: string;
}) => {
  return useQuery(
    [api.examCenter.list, search],
    () => getAllExamCenter(search),
    {
      select: ({ data }) => data.data,
      enabled,
      onError: (e: ErrorResponseData) => {
        responseErrorHandler(e);
      },
    }
  );
};

export interface IAddExamCenter {
  name: string;
  code: string;
  address: string;
}

const postExamCenter = (data: IAddExamCenter) => {
  return httpClient.post(api.examCenter.list, { ...data });
};

const useAddExamCenter = () => {
  const queryClient = useQueryClient();
  return useMutation(postExamCenter, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.examCenter.list);
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const deleteExamCenter = (id: string) => {
  return httpClient.delete(generatePath(api.examCenter.getSingle, { id }));
};

const useDeleteExamCenter = () => {
  const queryClient = useQueryClient();
  return useMutation(deleteExamCenter, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.examCenter.list);
      toastSuccess("Deleted Successfully");
    },
  });
};

const getSinlgeExamCenter = (id: string) => {
  return httpClient.get<IApiResponse<IAddExamCenter>>(
    generatePath(api.examCenter.getSingle, { id })
  );
};

const useGetSingleExamCenter = (id: string) => {
  return useQuery(
    [api.examCenter.getSingle, id],
    () => getSinlgeExamCenter(id),
    {
      select: data => data.data.data,
      enabled: !!id,
    }
  );
};

const updateSingleExamCenter = ({
  id,
  data,
}: {
  id: string;
  data: IAddExamCenter;
}) => {
  return httpClient.patch(generatePath(api.examCenter.getSingle, { id }), {
    ...data,
  });
};

const useUpdateSingleExamCenter = () => {
  const queryClient = useQueryClient();
  return useMutation(updateSingleExamCenter, {
    onSuccess: () => {
      queryClient.invalidateQueries([api.examCenter.list]);
      queryClient.invalidateQueries([api.examCenter.getSingle]);
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

// Exam Request

interface IExamRequest {
  exam_requests: IExamRequestList[];
  count: number;
  question_set: string;
  exam: IExamDetail;
  university: string;
  exam_name: string;
  exam_type: string;
  exam_date: string;
}
interface IExamRequestList {
  id: number;
  exam_request_id: string;
  roll_no?: number;
  status: boolean;
  email: string;
  phone_number: string;
  address: string;
  education_level: number;
  first_name: string;
  middle_name: string;
  last_name: string;
}
const getExamRequest = (exam_id: string) => {
  return httpClient.get<IApiResponse<IExamRequest>>(
    generatePath(api.examRequest.list, { exam_id })
  );
};
const useGetExamRequest = (exam_id: string) => {
  return useQuery(
    [api.examRequest.list, exam_id],
    () => getExamRequest(exam_id),
    {
      select: data => data.data.data,
    }
  );
};

const updateExamRequest = ({
  id,
  is_approved,
  remarks,
}: {
  id: string;
  is_approved: string;
  remarks: string;
}) => {
  return httpClient.patch(generatePath(api.examRequest.update, { id }), {
    is_approved,
    remarks,
  });
};

const useUpdateExamRequest = () => {
  const queryClient = useQueryClient();
  return useMutation(updateExamRequest, {
    onSuccess() {
      queryClient.invalidateQueries(api.examRequest.list);
      toastSuccess("Updated Successfully!");
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const bulkUpdateRequest = ({
  id,
  is_approved,
}: {
  id: string[];
  is_approved: string;
}) => {
  return httpClient.patch(generatePath(api.examRequest.bulkUpdate), {
    is_approved,
    id,
  });
};

const useBulkUpdateRequest = () => {
  const queryClient = useQueryClient();
  return useMutation(bulkUpdateRequest, {
    onSuccess() {
      queryClient.invalidateQueries(api.examRequest.list);
      toastSuccess("Updated Successfully!");
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

interface IExamRequestDetail {
  id: string;
  exam: string;
  user: string;
  is_approved: string;
  has_attempted: boolean;
  remarks?: string;
}
const getExamRequestDetail = (exam_id: string) => {
  return httpClient.get<IApiResponse<IExamRequestDetail>>(
    generatePath(api.examRequest.detail, { exam_id })
  );
};
const useGetExamRequestDetail = (exam_id: string) => {
  return useQuery(
    [api.examRequest.list, exam_id],
    () => getExamRequestDetail(exam_id),
    {
      select: data => data.data.data,
      enabled: !!exam_id,
    }
  );
};

// Result

export interface IExamResultDetail {
  exam_student_results: {
    id: number;
    student_id: number;
    student_name: string;
    marks_obtained: string | null;
    exam_date: string;
    result_id?: string;
    user_id?: string;
    has_attempted: boolean;
  }[];
  count: number;
  question_set: string;
  university: string;
  exam_name: string;
  exam_type: "ph" | "on";
  exam_date: string;
  exam_id: string;
}

const getResultByExam = (id: string, is_published: string) => {
  return httpClient.get<IApiResponse<IExamResultDetail>>(
    generatePath(api.exams.resultDetails, { exam_id: id }),
    {
      params: {
        is_published,
      },
    }
  );
};

const useGetResultByExam = (id: string, is_published: string) => {
  return useQuery(
    [api.exams.resultDetails, id, is_published],
    () => getResultByExam(id, is_published),
    {
      select: data => data.data.data,
    }
  );
};

interface IResultData {
  user?: string;
  exam?: string;
  marks: string;
  has_attempted?: boolean;
}

const updateResultMarks = ({
  data,
  result_id,
}: {
  result_id: string;
  data: IResultData;
}) => {
  return httpClient.patch(generatePath(api.exams.updateResult, { result_id }), {
    ...data,
  });
};

const updateResultAttednace = ({
  has_attempted,
  id,
}: {
  has_attempted: string;
  id: string;
}) => {
  return httpClient.patch(pathWithTrailingSlash(api.exams.attendance, { id }), {
    has_attempted,
  });
};

const addResultMarks = (data: IResultData) => {
  return httpClient.post(api.exams.addResult, data);
};

// Mock Exam

export interface IAddMockExam {
  name: string;
  date: string;
  start_time: string;
  end_time: string;
  admission_test: number;
  type: string;
  exam_center: number;
  question_set_id: number;
  batch_no: string;
  exam_sets: {
    exam: number;
    question_set: number;
  }[];
}

const postMockExam = (data: IAddMockExam) => {
  return httpClient.post(api.mock.add, data);
};

const usePostMockExam = () => {
  const queryClient = useQueryClient();
  return useMutation(postMockExam, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.mock.add);
      toastSuccess("Mock exam added successfully!");
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

export interface IMockDetail {
  id: string;
  name: string;
  admission_test: string;
  admission_test_details: { id: number; name: string };
  mock_test_set: {
    mock_test: number;
    question_set: number;
  }[];
}

const getMockExam = (searchValue: string) => {
  return httpClient.get<IApiResponse<IMockDetail[]>>(api.mock.add, {
    params: { search: searchValue },
  });
};
const useGetMockExam = (searchValue: string) => {
  return useQuery([api.mock.add, searchValue], () => getMockExam(searchValue), {
    select: data => data.data.data,
  });
};

const getSingleMock = (id: string) => {
  return httpClient.get<IApiResponse<IMockDetail>>(
    generatePath(api.mock.detail, { id })
  );
};

const useGetSingleMock = (id: string) => {
  return useQuery([api.mock.detail, id], () => getSingleMock(id), {
    select: data => data.data.data,
    enabled: !!id,
  });
};

const deleteMock = (id: string) => {
  return httpClient.delete(pathWithTrailingSlash(api.mock.detail, { id }));
};

const useDeleteMock = () => {
  const queryClient = useQueryClient();
  return useMutation(deleteMock, {
    onSuccess: () => {
      queryClient.invalidateQueries(api.mock.detail);
      queryClient.invalidateQueries(api.mock.add);
      toastSuccess("Deleted Successfully");
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

const updateMockExam = ({ id, data }: { id: string; data: IAddMockExam }) => {
  return httpClient.put(pathWithTrailingSlash(api.mock.detail, { id }), data);
};

const useEditMockExam = () => {
  const queryClient = useQueryClient();
  return useMutation(updateMockExam, {
    onSuccess: () => {
      queryClient.invalidateQueries([api.mock.add]);
    },
  });
};

interface IResultImport {
  file: File | null;
  id: string;
}

const importExamResult = (data: IResultImport) => {
  return httpClient.post(
    pathWithTrailingSlash(api.exams.importResult, {
      exam_id: data.id,
    }),
    toFormData({
      file: data.file,
    })
  );
};

const useImportExamResult = () => {
  const queryClient = useQueryClient();
  return useMutation(importExamResult, {
    onSuccess: () => {
      queryClient.invalidateQueries([api.exams.resultDetails]);
      toastSuccess("Result Updated successfully!");
    },
    onError: (e: ErrorResponseData) => {
      responseErrorHandler(e);
    },
  });
};

export {
  useDeleteExam,
  useEditExam,
  usePostExam,
  useGetExams,
  useGetSingleExam,
  useGetAllExamCenter,
  useAddExamCenter,
  useDeleteExamCenter,
  useGetSingleExamCenter,
  useUpdateSingleExamCenter,
  useGetExamRequest,
  useUpdateExamRequest,
  useGetExamResults,
  useGetResultByExam,
  updateResultMarks,
  addResultMarks,
  usePostMockExam,
  useGetMockExam,
  useGetSingleMock,
  useDeleteMock,
  useGetUpcomingExam,
  useEditMockExam,
  useGetExamRequestDetail,
  updateResultAttednace,
  useBulkUpdateRequest,
  useImportExamResult,
};
