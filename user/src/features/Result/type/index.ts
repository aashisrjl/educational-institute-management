import { ImageObject } from '@eduPlatform/features/Exam';

export type ExamResultType = {
  exam_date?: string;
  exam_name: string;
  id?: number;
  marks_obtained: number;
  student_id?: string;
  student_name?: string;
  total_questions_attempted: number;
  total_question_count: number;
  total_right_answers: number;
  total_wrong_answers: number;
  full_marks: number;
  exam?: number;
  question_set_id?: number;
  total_time_taken?: number;
  pass_marks?: number;
  section_result?: {
    section: number;
    section_name: string;
    marks_obtained: number;
    total_marks: number;
  }[];
  rank?: number;
  total_student_count?: number;
};

export type ResultPreviewDataType = {
  children: ResultPreviewDataType[];
  exam_attempt_details: ResultPreviewAttemptType;
  has_child: boolean;
  id: number;
  marks: number;
  parent: {
    id: number;
    question_text: string;
    question_image: ImageObject[];
  };
  question_answer_options: ResultPreviewAnswerType[];
  question_images: ImageObject[];
  question_solution: ResultSolutionType;
  question_text: string;
  section: string;
  subject: number;
  bookmark_id: number;
};

export type ResultPreviewAnswerType = {
  answer_option_images: ImageObject[];
  answer_text: string;
  id: number;
  is_correct: boolean;
};

export type ResultPreviewAttemptType = {
  answer_option: number;
  exam: number;
  is_correct: boolean;
  question: number;
  user: number;
};

export type ResultSolutionType = {
  id: number;
  description: string;
  solution_images: ImageObject[];
};
