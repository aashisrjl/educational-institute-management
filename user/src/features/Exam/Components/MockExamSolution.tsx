import { PreviewMathText } from '@eduPlatform/components/PreviewMathText';
import { getSelectionDetails } from '../utils/GetAnswerStatus';
import { ExamImage } from './ExamImage';
import { ExamSolutionProps } from './type';

import { HStack, SimpleGrid, Text, VStack } from '@chakra-ui/react';

export const MockExamSolution = ({
  question,
  selectedOption,
}: ExamSolutionProps) => {
  const { correctValue, isCorrect, selectedValue } = getSelectionDetails({
    question,
    selectedOption,
  });

  return (
    <VStack alignItems={'start'}>
      <HStack gap={1} flexWrap={{ base: 'wrap', md: 'nowrap' }}>
        <Text>Your answer was</Text>
        <Text
          display={'inline-block'}
          color={isCorrect ? 'success.500' : 'error.500'}
        >
          Option {selectedValue}.
        </Text>

        <Text>Right answer is</Text>

        <Text display={'inline-block'} color={'success.500'}>
          Option {correctValue}.
        </Text>
      </HStack>
      <VStack
        width={'100%'}
        wordBreak="break-word"
        whiteSpace={'wrap'}
        overflowWrap="anywhere"
        alignItems={'start'}
      >
        <Text fontWeight={'bold'}>Solution</Text>
        <PreviewMathText
          text={question?.question_solution?.description ?? ''}
        />
      </VStack>
      {question?.question_solution?.solution_images?.length !== 0 && (
        <SimpleGrid
          columns={{ base: 1, md: 2 }}
          color={'gray.500'}
          gap={10}
          rowGap={6}
        >
          {question.question_solution?.solution_images?.map(
            ({ image }, index) => <ExamImage image={image} key={index} />,
          )}
        </SimpleGrid>
      )}
    </VStack>
  );
};
