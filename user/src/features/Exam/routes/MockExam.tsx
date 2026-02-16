import {
  Box,
  Button,
  Flex,
  HStack,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Text,
  VStack,
} from '@chakra-ui/react';
import {
  ClipboardText,
  CloseSquare,
  DocumentTextBlack,
  TickSquare,
} from '@eduPlatform/assets/svg';
import { AppLayout } from '@eduPlatform/components/Elements/Layout/AppLayout';
import { ScrollToTop } from '@eduPlatform/components/Elements/ScrollToTop';
import { ExamSkeleton } from '@eduPlatform/components/Elements/Skeleton';
import { generateStartNumber } from '@eduPlatform/utility/calcStartNumber';
import { FormEvent, useEffect, useState } from 'react';
import { FormProvider } from 'react-hook-form';
import { useLocation } from 'react-router-dom';
import { MockExamForm } from '../Components/MockExamForm';
import { QuestionNumber } from '../Components/QuestionNumber';
import { SubmitConfirmation } from '../Components/SubmitConfirmation';
import { MockExamState } from '../Components/type';
import { useBookmarkClick, useMockExamForm } from '../hooks';
import {
  useGetMockExamQuestions,
  useSectionList,
} from '../hooks/query/useMockExam';
import { QuestionType, SectionType } from '../type';
const examIDs = (data: QuestionType[]) => {
  const ids = data.map((examData) => {
    if (examData.has_child && examData.children) {
      return examData.children.map((child) => child.id);
    } else {
      return examData.id;
    }
  });
  return ids.flat();
};

export const MockExam = () => {
  const { formMethods, onOptionSelect } = useMockExamForm();
  const [bookmarks, setBookMarks] = useState<Record<number, number>>({});
  const {
    question_set_id,
    admission_test,
    full_marks,
    exam_name,
    total_question,
    pass_marks,
  } = useLocation().state as MockExamState;
  const [solution, setSolution] = useState<{
    [key: string]: boolean;
  }>();

  const { onBookmarkClick } = useBookmarkClick({ bookmarks, setBookMarks });

  const [sectionId, setSectionId] = useState<number>(0);

  const { data: sectionData } = useSectionList(
    Number(admission_test),
    Number(question_set_id),
  );

  const [mock_result, setMockResult] = useState({
    marks_obtained: 0,
    correct_answer: 0,
    incorrect_answer: 0,
  });

  const { data: ExamData, isLoading } = useGetMockExamQuestions({
    question_set_id: Number(question_set_id),
    section_id:
      (sectionData && sectionData[sectionId]?.id) ||
      (sectionData ? sectionData[0]?.id : 0),
  });

  const questionId = examIDs(ExamData ?? []);

  const result = {
    exam_name: exam_name,
    marks_obtained: mock_result?.marks_obtained,
    total_questions_attempted: solution ? Object.keys(solution).length : 0,
    total_question_count: total_question,
    total_right_answers: mock_result?.correct_answer,
    total_wrong_answers(): number {
      return this.total_question_count - this.total_right_answers;
    },
    full_marks: Number(full_marks),
    pass_marks,
  };

  useEffect(() => {
    if (ExamData) {
      setBookMarks(
        ExamData.filter((item) => item.bookmark_id).reduce(
          (acc, { id, bookmark_id }) => {
            acc[id] = bookmark_id;
            return acc;
          },
          {} as Record<number, number>,
        ),
      );
    }
  }, [ExamData]);

  const retakeTest = () => {
    formMethods.reset();
    setSolution({});
    setMockResult({
      marks_obtained: 0,
      incorrect_answer: 0,
      correct_answer: 0,
    });
    setSectionId(0);
  };

  const startNumber = sectionData ? generateStartNumber(sectionData) : [];
  return (
    <AppLayout breadcrumb={['MOCK_EXAM']} breadcrumbText={exam_name}>
      <ScrollToTop state={sectionId} />
      <VStack width={'100%'} alignItems={'start'}>
        <VStack alignItems={'start'}>
          <Text fontSize={'xl'} fontWeight={800}>
            Exam: {exam_name}
          </Text>
          <HStack fontWeight={500} gap={6} flexWrap={'wrap'}>
            <HStack display={'flex'} gap={2} color={'gray.700'}>
              <DocumentTextBlack />
              <Text>Full marks: {full_marks}</Text>
            </HStack>
            <HStack display={'flex'} gap={2} color={'gray.700'}>
              <ClipboardText />
              <Text color={'primaryColor'}>
                Marks Obtained: {result.marks_obtained}
              </Text>
            </HStack>
            <HStack display={'flex'} gap={2} color={'gray.700'}>
              <TickSquare />
              <Text color={'success.500'}>
                Total Correct Answers: {result.total_right_answers}
              </Text>
            </HStack>
            <HStack display={'flex'} gap={2} color={'gray.700'}>
              <CloseSquare />
              <Text color={'error.500'}>
                Total Incorrect Answers: {mock_result?.incorrect_answer}
              </Text>
            </HStack>
          </HStack>
        </VStack>
        <VStack width={'100%'} alignItems={'start'}>
          <Tabs
            width={'100%'}
            index={sectionId}
            onChange={(index) => {
              setSectionId(index);
            }}
            isLazy
          >
            <Flex width={'100%'} justifyContent={'space-between'} gap={10}>
              <Flex
                overflowX={'scroll'}
                overflowY={'visible'}
                width={'80%'}
                css={{
                  '&::-webkit-scrollbar': {
                    width: '0px',
                    height: '0px',
                  },
                }}
              >
                <TabList width={'min-content'}>
                  {sectionData?.map((section: SectionType, index: number) => (
                    <Tab
                      _disabled={{
                        color: 'gray.500',
                        fontWeight: 500,
                      }}
                      key={index}
                      whiteSpace={'nowrap'}
                      color={'gray.500'}
                      fontWeight={500}
                      _selected={{
                        borderBottomColor: 'primaryColor',
                        color: 'gray.700',
                        fontWeight: 700,
                        borderWidth: 3.5,
                        _disabled: {
                          borderBottomColor: 'primaryColor',
                          color: 'gray.700',
                          fontWeight: 700,
                          borderWidth: 3.5,
                        },
                      }}
                    >
                      {section.name}
                    </Tab>
                  ))}
                </TabList>
              </Flex>
              <Flex>
                {sectionData && sectionId < sectionData?.length - 1 ? (
                  <Button
                    onClick={() => {
                      setSectionId((sectionId) => sectionId + 1);
                    }}
                  >
                    Next Section
                  </Button>
                ) : (
                  <SubmitConfirmation
                    resultData={{
                      ...result,
                      total_wrong_answers: result.total_wrong_answers(),
                    }}
                    isMockExam={true}
                    retakeTest={retakeTest}
                  />
                )}
              </Flex>
            </Flex>
            <TabPanels>
              {sectionData?.map((section) => (
                <TabPanel
                  px={0}
                  display={'flex'}
                  flexDirection={'column'}
                  gap={6}
                  key={section.id}
                >
                  <QuestionNumber
                    startNumber={startNumber[sectionId].startNumber}
                    questionId={questionId}
                    solution={solution}
                  />
                  {isLoading && (
                    <ExamSkeleton skeletonLength={4} isLoaded={false} />
                  )}
                  <FormProvider {...formMethods}>
                    <VStack gap={6}>
                      {ExamData?.map(
                        (question: QuestionType, index: number) => (
                          <Box
                            as={'form'}
                            key={question.id}
                            width={'100%'}
                            onChange={(e: FormEvent<HTMLDivElement>) => {
                              const event = e.target as HTMLTextAreaElement;
                              const [question_id, selectedOption] = (
                                event?.id as string
                              ).split(',');

                              onOptionSelect({
                                data: {
                                  question_id,
                                  question,
                                  selectedOption,
                                },
                                setMockResult,
                                setSolution,
                              });
                            }}
                          >
                            <MockExamForm
                              startNumber={startNumber[sectionId].startNumber}
                              questionId={questionId}
                              question={question as unknown as QuestionType}
                              isChild={false}
                              px={10}
                              py={10}
                              key={question.id + index}
                              isBookmarked={!!bookmarks[question.id]}
                              onBookMarkClick={onBookmarkClick}
                            />
                          </Box>
                        ),
                      )}
                    </VStack>
                  </FormProvider>
                  <Flex width={'100%'} justifyContent={'space-between'}>
                    {sectionId > 0 && (
                      <Button
                        px={4}
                        variant={'outline'}
                        onClick={() => {
                          setSectionId((sectionId) => sectionId - 1);
                        }}
                      >
                        Previous
                      </Button>
                    )}
                    <Flex width={'100%'} justifyContent={'end'}>
                      {sectionData && sectionId < sectionData?.length - 1 ? (
                        <Button
                          justifySelf={'end'}
                          onClick={() => {
                            setSectionId((sectionId) => sectionId + 1);
                          }}
                        >
                          Next
                        </Button>
                      ) : (
                        <SubmitConfirmation
                          resultData={{
                            ...result,
                            total_wrong_answers: result.total_wrong_answers(),
                          }}
                          isMockExam={true}
                          retakeTest={retakeTest}
                        />
                      )}
                    </Flex>
                  </Flex>
                </TabPanel>
              ))}
            </TabPanels>
          </Tabs>
        </VStack>
      </VStack>
    </AppLayout>
  );
};
