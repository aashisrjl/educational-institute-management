import { ResultPreviewDataType } from '../type';

export type MarksProps = {
  leftText: string;
  rightText?: string;
  backgroundColor: string;
  textColor: string;
};

export type QuestionPreviewProps = {
  question: ResultPreviewDataType;
  px: number;
  py: number;
  questionLists: ResultPreviewDataType[];
  isChild?: boolean;
  isBookmarked?: boolean;
  onBookMarkClick?: (questionId: number) => void;
};

export type QuestionSolutionPreviewProps = {
  question: ResultPreviewDataType;
  selectedOption: string;
};

export type ResultState = {
  full_marks: number;
  exam_name: string;
  marks_obtained: number;
  exam_id: number;
  result_id: number;
  question_set_id: number;
};
