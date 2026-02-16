import {
  Box,
  HStack,
  IconButton,
  Image,
  SimpleGrid,
  Text,
  VStack,
} from '@chakra-ui/react';
import { QuestionImage } from '@eduPlatform/assets/images';
import { Bookmarked, Bookmarks } from '@eduPlatform/assets/svg';
import FormControl from '@eduPlatform/components/Elements/Form/FormControl';
import { colors } from '@eduPlatform/theme';
import { imagePath } from '@eduPlatform/utility/imagePath';
import { useFormContext } from 'react-hook-form';
import { QuestionType } from '../type';
import { ExamImage } from './ExamImage';
import { MockExamSolution } from './MockExamSolution';
import { MockExamFormType } from './type';
import { generateAlphabetNumerals } from '@eduPlatform/utility/generateNumber';
import { PreviewMathText } from '@eduPlatform/components/PreviewMathText';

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
    return {
      value: option.id.toString(),
      label,
      hasImage,
      is_correct: option.is_correct,
    };
  });
};

export const MockExamForm = ({
  question,
  px,
  py,
  isChild,
  questionId,
  solution,
  isBookmarked,
  startNumber,
  onBookMarkClick,
}: MockExamFormType) => {
  const { watch, control } = useFormContext();

  const optionsText = getFormattedData(question);

  const current_id =
    questionId.find(function (id) {
      return id === question.id;
    }) ?? 0;

  return (
    <VStack
      width={'100%'}
      alignItems={'start'}
      background={'gray.50'}
      borderRadius={'24px'}
      px={px}
      py={py}
      gap={question.has_child ? 2 : 6}
      id={`${question.id}`}
    >
      <HStack
        justifyContent={'space-between'}
        width={'100%'}
        flexWrap={'wrap'}
        alignItems={'center'}
      >
        <HStack fontWeight={500} alignItems={'start'} wordBreak={'break-all'}>
          {!question.has_child && (
            <Text whiteSpace={'nowrap'}>
              {questionId.indexOf(current_id) + 1 + startNumber}.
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
              <Text whiteSpace={'nowrap'}>Mark Question</Text>
            </Box>
          )}
          <IconButton
            display={isChild ? 'none' : 'flex'}
            background={'primay.500'}
            icon={isBookmarked ? <Bookmarked /> : <Bookmarks />}
            aria-label="bookmarks"
            variant={'ghost'}
            onClick={() => {
              onBookMarkClick && onBookMarkClick(question.id);
            }}
          />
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

      {!question.has_child && question.question_answer_options && (
        <>
          {watch(`${question.id}`) ? (
            <SimpleGrid columns={{ base: 1, lg: 2 }} rowGap={4} gap={16}>
              {question.question_answer_options.map(
                (
                  { answer_text, id, answer_option_images, is_correct },
                  index,
                ) => (
                  <HStack key={id} alignItems={{ base: 'start', md: 'center' }}>
                    <Box
                      width={4}
                      height={4}
                      rounded={'full'}
                      display={'flex'}
                      borderWidth={2}
                      borderColor={
                        is_correct
                          ? 'successColor'
                          : watch(`${question.id}`) === id.toString()
                            ? 'error.500'
                            : 'gray.500'
                      }
                      alignItems={'center'}
                      justifyContent={'center'}
                    >
                      {watch(`${question.id}`) === id.toString() && (
                        <Box
                          width={2}
                          height={2}
                          rounded={'full'}
                          background={
                            is_correct ? colors.successColor : colors.error[500]
                          }
                        />
                      )}
                    </Box>
                    <Box
                      color={
                        is_correct
                          ? colors.successColor
                          : watch(`${question.id}`) === id.toString()
                            ? colors.errorColor
                            : ''
                      }
                      fontWeight={
                        is_correct || watch(`${question.id}`) === id.toString()
                          ? 'bold'
                          : ''
                      }
                    >
                      {answer_option_images?.length === 0 && (
                        <HStack gap={1}>
                          <Text>
                            {generateAlphabetNumerals({
                              index,
                              isUpperCase: true,
                            })}
                            .
                          </Text>
                          <PreviewMathText text={answer_text} />
                        </HStack>
                      )}
                      {answer_option_images?.length !== 0 && (
                        <HStack
                          alignItems={{ base: 'start', md: 'center' }}
                          gap={2}
                        >
                          <Text display={'inline-block'}>
                            {generateAlphabetNumerals({
                              index,
                              isUpperCase: true,
                            })}
                            .
                          </Text>
                          <VStack>
                            <SimpleGrid
                              columns={
                                answer_option_images?.length > 1
                                  ? { base: 1, md: 2 }
                                  : 1
                              }
                              gap={4}
                            >
                              {answer_option_images?.map(({ image }) => (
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
                            {answer_text && (
                              <PreviewMathText text={answer_text} />
                            )}
                          </VStack>
                        </HStack>
                      )}
                    </Box>
                  </HStack>
                ),
              )}
            </SimpleGrid>
          ) : (
            <VStack gap={6} alignItems={'start'}>
              <FormControl
                inputControl="radio"
                radioLabels={optionsText}
                columns={{ base: 1, xl: 2 }}
                gap={16}
                control={control}
                name={`${question.id}`}
                maxW={'424px'}
                borderColor={'gray.500'}
                colorScheme="blue"
                hasNumber
              />
            </VStack>
          )}
        </>
      )}
      {watch(`${question.id}`) && (
        <MockExamSolution
          question={question}
          selectedOption={watch(`${question.id}`)}
        />
      )}

      <VStack width={'100%'} gap={3}>
        {question.has_child &&
          question.children?.map((children, index) => (
            <MockExamForm
              questionId={questionId}
              question={children}
              px={0}
              py={0}
              isChild={true}
              key={index + question.id}
              startNumber={startNumber}
              solution={solution}
            />
          ))}
      </VStack>
    </VStack>
  );
};
