export type QuestionType = {
  id: number;
  question_text: string;
  question_images: ImageObject[];
  subject: number;
  section: string;
  marks: number;
  has_child: boolean;
  children?: QuestionType[];
  question_solution?: {
    id: string;
    description: string;
    solution_images: ImageObject[];
  };
  parent?: {
    id: number;
    question_text: string;
    question_image: string;
  };
  question_answer_options: AnswerType[] | MockExamAnswerType[];
  bookmark_id: number;
};

export type SectionType = {
  id: number;
  name: string;
  code: string;
  description: string;
  admission_test: number;
  question_count: number;
};

export type AnswerType = {
  id: number;
  answer_text: string;
  answer_option_images: ImageObject[];
  is_correct?: boolean;
};

export type AnswerAttemptType = {
  exam: number;
  user: number;
  question: number;
  answer_option: number;
};

export type ImageObject = {
  id: number;
  question: number;
  image: string;
};

export type SubmitAnswerType = {
  exam: number;
};

export type MockExamCheckType = {
  message: string;
  solution_description: string;
  solution_image?: [];
  success: boolean;
  correct_answer: number;
  is_correct: boolean;
  selected_answer: number;
};

export type MockExamAnswerType = {
  id: number;
  answer_text: string;
  answer_option_images: ImageObject[];
  is_correct: boolean;
};
export type BookMarkType = {
  question: number;
};

export type BookMarkResponseType = {
  id: number;
  user: number;
  question_detail: QuestionType;
};

export type InstructionParamsType = {
  id: string;
  exam: string;
};

export type InstructionStateType = {
  instructions: string;
  name: string;
  isAttemptable: boolean;
  questionSetId: number;
  admissionTestId: number;
  status: string;
};
