import { Box, Flex, HStack, SimpleGrid, Text, VStack } from '@chakra-ui/react';
import FormControl from '@eduPlatform/components/Elements/Form/FormControl';
// import { totalExamQuestionPageSize } from '@eduPlatform/constants';
import { PreviewMathText } from '@eduPlatform/components/PreviewMathText';
import { useEffect } from 'react';
import { useLiveExamForm } from '../hooks/form/useLiveExamForm';
import { QuestionType } from '../type';
import { ExamImage } from './ExamImage';
import { ExamFormType } from './type';

const getFormattedData = (data: QuestionType) => {
  if (!data?.question_answer_options) return [];

  return data.question_answer_options.map((option) => {
    const hasImage = option.answer_option_images?.length !== 0;
    const label = hasImage
      ? {
          text: option.answer_text,
          image: option.answer_option_images?.map(({ image }) => image),
        }
      : option.answer_text ?? '';
    return { value: option.id.toString(), label, hasImage };
  });
};

export const ExamForm = ({
  question,
  px,
  py,
  questionId,
  selectedData,
  startNumber,
}: ExamFormType) => {
  const { formMethods: liveExamMethods, selectAnswer } = useLiveExamForm();

  const optionsText = getFormattedData(question);

  const selectedAnswer = selectedData?.find(function (option) {
    return option?.question === question.id;
  });

  const selectedOption = optionsText.find(function (option) {
    return option.value === selectedAnswer?.answer_option?.toString();
  });

  const current_id = questionId.find(function (id) {
    return id === question.id;
  });

  useEffect(() => {
    if (selectedOption?.value) {
      const data = {
        [question.id]: selectedOption?.value,
      };
      liveExamMethods.reset({ ...data });
    }
  }, [selectedOption?.value]);

  return (
    <VStack
      width={'100%'}
      alignItems={'start'}
      background={'gray.50'}
      borderRadius={'24px'}
      px={px}
      py={py}
      gap={question.has_child ? 2 : 6}
      id={question.id.toString()}
      // Added this for scroll into view for "margin" element
      scrollMargin={px + 10}
    >
      <HStack
        justifyContent={'space-between'}
        width={'100%'}
        flexWrap={'wrap'}
        alignItems={'center'}
      >
        <HStack fontWeight={500} alignItems={'start'}>
          {!question.has_child && (
            <Text>
              {questionId.indexOf(current_id ? current_id : NaN) +
                1 +
                startNumber}
              .
            </Text>
          )}
          <PreviewMathText text={question.question_text} />
        </HStack>
        <HStack gap={1} justifyContent={'end'} flexGrow={1}>
          {!question.has_child && (
            <Box
              display={'flex'}
              gap={1}
              rounded={'full'}
              background="success.500"
              paddingX={5}
              paddingY={1}
              fontSize={'sm'}
              color={'white'}
              fontWeight={500}
            >
              <Text>{Math.round(Number(question.marks) * 100) / 100}</Text>
              <Flex gap={1}>
                <Text whiteSpace={'nowrap'}>Mark</Text>
                <Text display={{ base: 'none', lg: 'flex' }}>Question</Text>
              </Flex>
            </Box>
          )}
        </HStack>
      </HStack>

      {question?.question_images?.length !== 0 && (
        <SimpleGrid
          columns={{ base: 1, md: 2 }}
          color={'gray.500'}
          gap={10}
          rowGap={6}
        >
          {question.question_images.map(({ image }, index) => (
            <ExamImage image={image} key={index} />
          ))}
        </SimpleGrid>
      )}
      <form onChange={liveExamMethods.handleSubmit(selectAnswer)}>
        {!question.has_child && question.question_answer_options && (
          <VStack gap={6} alignItems={'start'}>
            <FormControl
              inputControl="radio"
              hasNumber
              radioLabels={optionsText}
              columns={{ base: 1, lg: 2 }}
              gap={16}
              control={liveExamMethods.control}
              name={`${question.id}`}
              maxW={'424px'}
              borderColor={'gray.500'}
              colorScheme="blue"
            />
          </VStack>
        )}
      </form>
      <VStack width={'100%'} gap={3}>
        {question.has_child &&
          question.children?.map((children) => (
            <ExamForm
              startNumber={startNumber}
              questionId={questionId}
              question={children}
              px={0}
              py={0}
              isChild={true}
              key={`${children?.id}${children.has_child}`}
              selectedData={selectedData}
            />
          ))}
      </VStack>
    </VStack>
  );
};
