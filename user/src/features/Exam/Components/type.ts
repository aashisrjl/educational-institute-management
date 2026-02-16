import { AnswerAttemptType, MockExamCheckType, QuestionType } from '../type';

export type ExamFormType = {
  question: QuestionType;
  px: number;
  py: number;
  isChild: boolean;
  questionId: number[];
  selectedData: AnswerAttemptType[];
  startNumber: number;
};

export type MockExamFormType = {
  question: QuestionType;
  px: number;
  py: number;
  isChild: boolean;
  questionId: number[];
  startNumber: number;
  solution?: { [key: string]: MockExamCheckType };
  isBookmarked?: boolean;
  onBookMarkClick?: (questionId: number) => void;
};

export type ExamSolutionProps = {
  question: QuestionType;
  selectedOption: string;
};

export type ExamState = {
  question_set_id?: number;
  exam_id?: number;
  admission_test?: number;
  endTime: string;
};

export type MockExamState = {
  question_set_id: number;
  exam_id: number;
  admission_test: number;
  full_marks: number;
  exam_name: string;
  total_question: number;
  pass_marks: number;
};
