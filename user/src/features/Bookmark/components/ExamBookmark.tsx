import {
  Box,
  Button,
  Collapse,
  Flex,
  HStack,
  SimpleGrid,
  Text,
  VStack,
  useDisclosure,
} from '@chakra-ui/react';
import { Export } from '@eduPlatform/assets/svg';
import { PreviewMathText } from '@eduPlatform/components/PreviewMathText';
import { QuestionType } from '@eduPlatform/features/Exam';
import { colors } from '@eduPlatform/theme';
import { generateAlphabetNumerals } from '@eduPlatform/utility/generateNumber';
import { BookmarkImage } from './BookmarkImage';
import { DeleteBookmark } from './DeleteBookmark';

export const ExamBookmark = ({
  bookmark_no,
  bookmark_id,
  question,
}: {
  bookmark_no: number | string;
  bookmark_id?: number;
  question: QuestionType;
}) => {
  const { isOpen, onToggle } = useDisclosure();

  const correctOption = question.question_answer_options.find(
    (option) => option.is_correct,
  );

  return (
    <VStack
      boxShadow={
        question.parent === null
          ? `1px 3px 22px 0px ${colors.cardShadowColor}`
          : 'none'
      }
      p={question.parent === null ? 6 : 0}
      borderRadius={'16px'}
      width={'100%'}
      alignItems={'start'}
      gap={4}
    >
      <HStack
        justifyContent={'space-between'}
        width={'100%'}
        alignItems={'start'}
        fontWeight={500}
      >
        <HStack alignItems={'start'}>
          <Text>{bookmark_no}.</Text>
          <PreviewMathText text={question.question_text} />
        </HStack>
      </HStack>
      {question?.question_images?.length !== 0 && (
        <SimpleGrid
          columns={{ base: 1, md: 2 }}
          color={'gray.500'}
          gap={10}
          rowGap={6}
        >
          {question.question_images.map(({ image }) => (
            <BookmarkImage image={image} key={image} />
          ))}
        </SimpleGrid>
      )}

      {!question.has_child &&
        question.question_answer_options &&
        correctOption && (
          <Flex pl={5} fontWeight={500}>
            {correctOption?.answer_option_images?.length === 0 && (
              <HStack gap={1} fontSize={'sm'} color={'success.500'}>
                <Text color={'gray.500'}>Right Answer is</Text>
                <PreviewMathText text={correctOption?.answer_text} />
              </HStack>
            )}
            {correctOption?.answer_option_images?.length !== 0 && (
              <VStack
                alignItems={'start'}
                gap={2}
                fontSize={'sm'}
                color={'success.500'}
              >
                <Text display={'inline-block'} color={'gray.500'}>
                  Right Answer is
                </Text>
                <VStack>
                  <SimpleGrid
                    columns={
                      correctOption?.answer_option_images?.length > 1
                        ? { base: 1, md: 2 }
                        : 1
                    }
                    gap={4}
                  >
                    {correctOption?.answer_option_images?.map(({ image }) => (
                      <BookmarkImage image={image} key={image} />
                    ))}
                  </SimpleGrid>
                  {correctOption?.answer_text && (
                    <Box textAlign={'center'} fontWeight={500}>
                      <PreviewMathText text={correctOption?.answer_text} />
                    </Box>
                  )}
                </VStack>
              </VStack>
            )}
          </Flex>
        )}
      {!question.has_child && (
        <VStack
          pl={5}
          fontWeight={500}
          width={'100%'}
          wordBreak="break-word"
          whiteSpace={'wrap'}
          overflowWrap="anywhere"
          alignItems={'start'}
          color={'gray.500'}
          fontSize={'sm'}
          gap={1}
        >
          <Text flexShrink={0} fontWeight={'bold'}>
            Solution
          </Text>
          <PreviewMathText
            text={question?.question_solution?.description ?? ''}
          />
          {question?.question_solution?.solution_images?.length !== 0 && (
            <SimpleGrid
              columns={{ base: 1, md: 2 }}
              color={'gray.500'}
              gap={10}
              rowGap={6}
            >
              {question.question_solution?.solution_images?.map(({ image }) => (
                <BookmarkImage image={image} key={image} />
              ))}
            </SimpleGrid>
          )}
        </VStack>
      )}
      {question?.has_child && (
        <Collapse
          in={isOpen}
          animateOpacity
          transition={{
            enter: { duration: 0.5 },
            exit: { duration: 0.3 },
          }}
          style={{ width: '100%' }}
        >
          <VStack width={'100%'} gap={0} px={3}>
            {question?.children?.map((question, index) => (
              <ExamBookmark
                question={question}
                key={question.id}
                bookmark_no={generateAlphabetNumerals({
                  index,
                  isUpperCase: false,
                })}
              />
            ))}
          </VStack>
        </Collapse>
      )}
      <HStack justifyContent={'end'} width={'100%'}>
        {question?.has_child && (
          <Button
            onClick={onToggle}
            aria-label="view bookmark"
            background={'primary.400'}
            px={4}
          >
            <Export />
          </Button>
        )}
        {question.parent === null && bookmark_id && (
          <DeleteBookmark bookmark_id={bookmark_id} />
        )}
      </HStack>
    </VStack>
  );
};
