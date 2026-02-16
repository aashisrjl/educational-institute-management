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
import {
  Bookmarked,
  Bookmarks,
  CharmCross,
  CharmTick,
} from '@eduPlatform/assets/svg';
import { PreviewMathText } from '@eduPlatform/components/PreviewMathText';
import { generateAlphabetNumerals } from '@eduPlatform/utility/generateNumber';
import { imagePath } from '@eduPlatform/utility/imagePath';
import { ResultSolution } from './ResultSolution';
import { QuestionPreviewProps } from './type';

export const QuestionPreview = ({
  question,
  px,
  py,
  questionLists,
  isBookmarked,
  isChild,
  onBookMarkClick,
}: QuestionPreviewProps) => {
  const selectedOption = question.exam_attempt_details?.answer_option;

  return (
    <VStack
      width={'100%'}
      alignItems={'start'}
      background={'gray.50'}
      borderRadius={'24px'}
      px={px}
      py={py}
      gap={question.has_child ? 2 : 6}
      id={question?.id.toString()}
      // Added this for scroll into view for "margin" element
      scrollMargin={px + 10}
    >
      <HStack
        justifyContent={'space-between'}
        width={'100%'}
        flexWrap={'wrap'}
        alignItems={{ base: 'center', lg: 'center' }}
      >
        <HStack fontWeight={500} alignItems={'start'}>
          {!question.has_child && (
            <Text>
              {questionLists.findIndex(
                (questionData) => questionData?.id === question.id,
              ) + 1}
              .
            </Text>
          )}
          <PreviewMathText text={question.question_text} />
        </HStack>
        <HStack gap={1} justifyContent={'end'} flexGrow={1}>
          {!question.has_child && (
            <>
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
                <Text>{question.marks}</Text>
                <Text whiteSpace={'nowrap'}>Mark Question</Text>
              </Box>
            </>
          )}
          <IconButton
            background={'primay.500'}
            display={!isChild ? 'flex' : 'none'}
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
          {question.question_images.map(({ image }) => (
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

      {!question.has_child && question.question_answer_options && (
        <SimpleGrid columns={{ base: 1, lg: 2 }} rowGap={4} gap={16}>
          {question.question_answer_options.map(
            ({ answer_text, id, answer_option_images, is_correct }, index) => (
              <HStack
                key={id}
                gap={4}
                alignItems={{ base: 'start', md: 'center' }}
              >
                <Box
                  width={5}
                  height={5}
                  borderRadius={6}
                  display={'flex'}
                  borderWidth={2}
                  borderColor={
                    is_correct
                      ? 'successColor'
                      : selectedOption === id
                        ? 'error.500'
                        : 'gray.500'
                  }
                  alignItems={'center'}
                  justifyContent={'center'}
                  position={'relative'}
                >
                  {selectedOption === id ? (
                    is_correct ? (
                      <CharmTick stroke="100px" />
                    ) : (
                      <CharmCross stroke="100px" />
                    )
                  ) : is_correct ? (
                    <CharmTick />
                  ) : null}
                  <Box
                    position={'absolute'}
                    width={selectedOption === id ? 9 : 4}
                    height={selectedOption === id ? 9 : 4}
                    display={'flex'}
                    alignItems={'center'}
                    justifyContent={'center'}
                    borderRadius={6}
                    background={
                      selectedOption === id
                        ? is_correct
                          ? 'success.500'
                          : 'error.500'
                        : 'none'
                    }
                    opacity={0.2}
                  />
                </Box>
                {answer_option_images?.length === 0 && (
                  <HStack gap={1}>
                    <Text>
                      {generateAlphabetNumerals({ index, isUpperCase: true })}.
                    </Text>
                    <PreviewMathText text={answer_text} />
                  </HStack>
                )}
                {answer_option_images?.length !== 0 && (
                  <HStack alignItems={{ base: 'start', md: 'center' }} gap={2}>
                    <Text display={'inline-block'}>
                      {generateAlphabetNumerals({ index, isUpperCase: true })}.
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
                        <Box textAlign={'center'} fontWeight={500}>
                          <PreviewMathText text={answer_text} />
                        </Box>
                      )}
                    </VStack>
                  </HStack>
                )}
              </HStack>
            ),
          )}
        </SimpleGrid>
      )}

      {!question?.has_child && (
        <ResultSolution
          selectedOption={`${question?.exam_attempt_details?.answer_option}`}
          question={question}
        />
      )}
      <VStack width={'100%'} gap={3}>
        {question.has_child &&
          question.children?.map((children) => (
            <QuestionPreview
              question={children}
              px={0}
              py={0}
              isChild={true}
              key={children.id}
              questionLists={questionLists}
            />
          ))}
      </VStack>
    </VStack>
  );
};
