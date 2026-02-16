import {
  GET_LIVE_EXAM,
  LIVE_EXAM_DETAIL_KEY,
  LIVE_EXAM_SECTION_LIST_KEY,
} from '@eduPlatform/constants/queryKeys';
import { httpClient } from '@eduPlatform/lib';
import { IAPIResponse } from '@eduPlatform/types';
import { useQuery } from '@tanstack/react-query';
import { EXAM_API_ENDPOINTS } from '../../api';
import { QuestionType, SectionType } from '../../type';
// import { totalExamQuestionPageSize } from '@eduPlatform/constants';
import { ExamType } from '@eduPlatform/features/UserProfile';
import { pathWithTrailingSlash } from '@eduPlatform/utility/generateRoutes';

const getLiveExam = ({
  question_set_id,
  section_id,
  // page,
}: {
  question_set_id: number;
  section_id: number;
  page: number;
}) => {
  return httpClient.get<IAPIResponse<QuestionType[]>>(
    pathWithTrailingSlash(EXAM_API_ENDPOINTS.LIVE_QUESTION_LIST, {
      question_set_id: question_set_id.toString(),
      section_id: section_id.toString(),
    }),
    // { params: { page: page, page_size: totalExamQuestionPageSize } },
  );
};

const getLiveExamDetail = (id: number) => {
  return httpClient.get<IAPIResponse<ExamType>>(
    pathWithTrailingSlash(EXAM_API_ENDPOINTS.LIVE_EXAM_DETAIL, { id: id }),
  );
};

const examSectionQuery = (id: number, question_set_id: number) => {
  return httpClient.get<IAPIResponse<SectionType[]>>(
    pathWithTrailingSlash(EXAM_API_ENDPOINTS.SECTION_LIST, {
      admission_test_id: id,
      question_set_id,
    }),
  );
};

export const useGetLiveExamQuestions = ({
  question_set_id,
  section_id,
  page,
}: {
  question_set_id: number;
  section_id: number;
  page: number;
}) => {
  return useQuery({
    queryKey: [`${GET_LIVE_EXAM + question_set_id + section_id + page}`],
    queryFn: () => getLiveExam({ question_set_id, section_id, page }),
    select: (response) => response?.data?.data,
    enabled: !!section_id,
  });
};

export const useLiveSectionList = (id: number, question_set_id: number) => {
  return useQuery({
    queryKey: [LIVE_EXAM_SECTION_LIST_KEY, id, question_set_id],
    queryFn: () => examSectionQuery(id, question_set_id),
    select: (response) => response?.data?.data,
  });
};

export const useGetLiveExamDetail = (id: number) => {
  return useQuery({
    queryKey: [LIVE_EXAM_DETAIL_KEY, id],
    queryFn: () => getLiveExamDetail(id),
    select: (response) => response?.data?.data,
  });
};
