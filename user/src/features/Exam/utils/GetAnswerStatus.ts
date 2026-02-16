import { ResultPreviewDataType } from '@eduPlatform/features/Result';
import { QuestionType } from '../type';
import { generateAlphabetNumerals } from '@eduPlatform/utility/generateNumber';

export function getSelectionDetails({
  question,
  selectedOption,
}: {
  question: QuestionType | ResultPreviewDataType;
  selectedOption: string;
}) {
  const selectedIndex = question.question_answer_options.findIndex(
    (option) => option.id.toString() === selectedOption,
  );
  const correctIndex = question.question_answer_options.findIndex(
    (option) => option.is_correct,
  );

  if (selectedIndex === -1) {
    return {
      isCorrect: false,
      selectedValue: '',
      correctValue: generateAlphabetNumerals({
        index: correctIndex,
        isUpperCase: true,
      }),
    };
  }

  const isCorrect = question.question_answer_options[selectedIndex].is_correct;

  return {
    isCorrect,
    selectedValue: generateAlphabetNumerals({
      index: selectedIndex,
      isUpperCase: true,
    }),
    correctValue: generateAlphabetNumerals({
      index: correctIndex,
      isUpperCase: true,
    }),
  };
}
