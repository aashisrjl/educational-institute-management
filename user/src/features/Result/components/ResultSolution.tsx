import { HStack, SimpleGrid, Text, VStack, Image, Box } from '@chakra-ui/react';
import { QuestionSolutionPreviewProps } from './type';
import { getSelectionDetails } from '@eduPlatform/features/Exam';
import { PreviewMathText } from '@eduPlatform/components/PreviewMathText';
import { QuestionImage } from '@eduPlatform/assets/images';
import { imagePath } from '@eduPlatform/utility/imagePath';

export const ResultSolution = ({
  selectedOption,
  question,
}: QuestionSolutionPreviewProps) => {
  const { correctValue, isCorrect, selectedValue } = getSelectionDetails({
    question,
    selectedOption,
  });
  return (
    <VStack alignItems={'start'}>
      <HStack gap={1} flexWrap={{ base: 'wrap', md: 'nowrap' }}>
        <Text>
          {/[A-Z]/.test(selectedValue)
            ? 'Your answer was'
            : 'None of the answers were selected.'}
        </Text>
        <Text
          display={'inline-block'}
          color={isCorrect ? 'success.500' : 'error.500'}
        >
          {/[A-Z]/.test(selectedValue) ? `Option ${selectedValue}.` : ''}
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
        <PreviewMathText text={question?.question_solution?.description} />
      </VStack>
      {question?.question_solution?.solution_images?.length !== 0 && (
        <SimpleGrid
          columns={{ base: 1, lg: 2 }}
          color={'gray.500'}
          gap={10}
          rowGap={6}
        >
          {question.question_solution?.solution_images?.map(({ image }) => (
            <Box
              key={image}
              display={'flex'}
              height={48}
              backgroundImage={!image ? QuestionImage : ''}
              gap={4}
            >
              <Image
                src={imagePath(image)}
                w={48}
                height={'100%'}
                borderRadius={'16px'}
              />
            </Box>
          ))}
        </SimpleGrid>
      )}
    </VStack>
  );
};
