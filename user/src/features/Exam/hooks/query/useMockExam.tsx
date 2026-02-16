import {
  GET_MOCK_EXAM,
  MOCK_EXAM_CHECK_KEY,
  MOCK_EXAM_SECTION_KEY,
} from '@eduPlatform/constants/queryKeys';
import { httpClient } from '@eduPlatform/lib';
import { IAPIResponse } from '@eduPlatform/types';
import { pathWithTrailingSlash } from '@eduPlatform/utility/generateRoutes';
import { useQuery } from '@tanstack/react-query';
import { EXAM_API_ENDPOINTS } from '../../api';
import { MockExamCheckType, QuestionType, SectionType } from '../../type';

const getMockExam = ({
  question_set_id,
  section_id,
}: {
  question_set_id: number;
  section_id: number;
}) => {
  return httpClient.get<IAPIResponse<QuestionType[]>>(
    pathWithTrailingSlash(EXAM_API_ENDPOINTS.MOCK_QUESTION_LIST, {
      question_set_id: question_set_id.toString(),
      section_id: section_id.toString(),
    }),
  );
};

export const mock_exam_attempt = async (
  question_id: string,
  answer_id: string,
) => {
  const response = await httpClient.get<MockExamCheckType>(
    pathWithTrailingSlash(EXAM_API_ENDPOINTS.MOCK_EXAM_CHECK, {
      question_id: question_id,
      answer_id: answer_id,
    }),
  );
  if (response?.data?.is_correct) {
    const previousCorrectCounter =
      Number(localStorage.getItem('Mock-Exam')) ?? 0;
    localStorage.setItem('Mock-Exam', (previousCorrectCounter + 1).toString());
  }

  return response;
};

const examSectionQuery = (id: number, question_set_id: number) => {
  return httpClient.get<IAPIResponse<SectionType[]>>(
    pathWithTrailingSlash(EXAM_API_ENDPOINTS.SECTION_LIST, {
      admission_test_id: id,
      question_set_id,
    }),
  );
};

export const useGetMockExamQuestions = ({
  question_set_id,
  section_id,
}: {
  question_set_id: number;
  section_id: number;
}) => {
  return useQuery({
    queryKey: [GET_MOCK_EXAM, question_set_id, section_id],
    queryFn: () => getMockExam({ question_set_id, section_id }),
    select: (response) => response?.data?.data,
    enabled: !!section_id,
  });
};

export const useSectionList = (id: number, question_set_id: number) => {
  return useQuery({
    queryKey: [MOCK_EXAM_SECTION_KEY, id, question_set_id],
    queryFn: () => examSectionQuery(id, question_set_id),
    select: (response) => response?.data?.data,
  });
};

export const useMockExamCheckAnswer = (
  question_id: string,
  answer_id: string,
) => {
  return useQuery({
    queryKey: [MOCK_EXAM_CHECK_KEY, { question_id, answer_id }],
    queryFn: () => mock_exam_attempt(question_id, answer_id),
    enabled: +answer_id !== 0,
    select: (response) => response?.data,
  });
};
