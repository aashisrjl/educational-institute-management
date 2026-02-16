import { useForm } from 'react-hook-form';
import { QuestionType } from '../../type';
import { getSelectionDetails } from '../../utils';

type OptionSelectParamsType = {
  data: {
    question_id: string;
    question: QuestionType;
    selectedOption: string;
  };
  setMockResult: React.Dispatch<
    React.SetStateAction<{
      marks_obtained: number;
      correct_answer: number;
      incorrect_answer: number;
    }>
  >;
  setSolution: React.Dispatch<
    React.SetStateAction<
      | {
          [key: string]: boolean;
        }
      | undefined
    >
  >;
};

export const useMockExamForm = () => {
  const formMethods = useForm({ defaultValues: {} });
  const onOptionSelect = ({
    data,
    setMockResult,
    setSolution,
  }: OptionSelectParamsType) => {
    const { question_id, question, selectedOption } = data;
    const questionData = question.has_child
      ? question.children?.find((child) => child.id === Number(question_id))
      : question;
    const { isCorrect } = getSelectionDetails({
      question: questionData ?? question,
      selectedOption,
    });

    setMockResult((prev) => {
      return isCorrect
        ? {
            correct_answer: prev.correct_answer + 1,
            marks_obtained:
              prev.marks_obtained + (Number(questionData?.marks) ?? 0),
            incorrect_answer: prev.incorrect_answer,
          }
        : {
            correct_answer: prev.correct_answer,
            marks_obtained: prev.marks_obtained,
            incorrect_answer: prev.incorrect_answer + 1,
          };
    });
    setSolution((prev) => {
      return {
        ...prev,
        [data.question_id]: !!isCorrect,
      };
    });
  };

  return { formMethods, onOptionSelect };
};
