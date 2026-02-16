import {
  Button,
  Flex,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Text,
  VStack,
} from '@chakra-ui/react';
// import { Pagination } from '@eduPlatform/components/Elements/Pagination';
import { ScrollToTop } from '@eduPlatform/components/Elements/ScrollToTop';
import {
  ExamSkeleton,
  NormalSkeleton,
} from '@eduPlatform/components/Elements/Skeleton';
import { LOCALSTORAGE_SECTION_KEY } from '@eduPlatform/constants/queryKeys';
import { generateStartNumber } from '@eduPlatform/utility/calcStartNumber';
import { pathWithTrailingSlash } from '@eduPlatform/utility/generateRoutes';
import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useExamAttemptDataQuery } from '../hooks/query/useExamAttempt';
import {
  useGetLiveExamQuestions,
  useLiveSectionList,
} from '../hooks/query/useLiveExam';
import { QuestionType, SectionType } from '../type';
import { ExamForm } from './ExamForm';
import { QuestionNumber } from './QuestionNumber';
import { SubmitConfirmation } from './SubmitConfirmation';
import { ExamState } from './type';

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

export const ExamComponent = () => {
  const { question_set_id, exam_id, admission_test } = useLocation()
    .state as ExamState;

  const [current_page, setCurrentPage] = useState(1);

  const stored_section_data = localStorage.getItem(
    pathWithTrailingSlash(LOCALSTORAGE_SECTION_KEY, {
      exam_id: exam_id ?? '',
    }),
  );

  const [sectionId, setSectionId] = useState<number>(
    Number(stored_section_data) ?? 0,
  );

  const { data: sectionData } = useLiveSectionList(
    Number(admission_test),
    Number(question_set_id),
  );
  const { data: answerLog } = useExamAttemptDataQuery(Number(exam_id));

  const { data: liveExamData, isLoading } = useGetLiveExamQuestions({
    question_set_id: Number(question_set_id),
    section_id:
      (sectionData && sectionData[sectionId]?.id) ||
      (sectionData ? sectionData[0]?.id : 0),
    page: current_page,
  });

  const startNumber = sectionData ? generateStartNumber(sectionData) : [];

  return (
    <VStack width={'100%'} alignItems={'start'}>
      <ScrollToTop state={sectionId} />
      <Tabs
        width={'100%'}
        height={'max-content'}
        index={sectionId}
        onChange={(index) => {
          localStorage.setItem(
            pathWithTrailingSlash(LOCALSTORAGE_SECTION_KEY, {
              exam_id: exam_id ?? '',
            }),
            index.toString(),
          );
          setSectionId(index);
          setCurrentPage(1);
        }}
        isLazy
      >
        <Flex
          width={'100%'}
          justifyContent={'space-between'}
          height={'max-content'}
          gap={5}
        >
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
            <TabList>
              {sectionData?.map((section: SectionType, index: number) => (
                <Tab
                  key={index}
                  whiteSpace={'nowrap'}
                  color={'gray.500'}
                  fontWeight={500}
                  _selected={{
                    borderBottomColor: 'primaryColor',
                    color: 'gray.700',
                    fontWeight: 700,
                    borderWidth: 3.5,
                  }}
                  overflowY={'visible'}
                >
                  {section.name}
                </Tab>
              ))}
            </TabList>
          </Flex>
          {sectionData && sectionId < sectionData?.length - 1 ? (
            <Button
              onClick={() => {
                setSectionId((sectionId) => sectionId + 1);
                localStorage.setItem(
                  pathWithTrailingSlash(LOCALSTORAGE_SECTION_KEY, {
                    exam_id: exam_id ?? '',
                  }),
                  `${sectionId + 1}`,
                );
              }}
            >
              Next Section
            </Button>
          ) : (
            <SubmitConfirmation />
          )}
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
              <VStack alignItems={'start'} gap={4}>
                <Text fontWeight={500}>Question Number</Text>
                {answerLog && liveExamData && (
                  <QuestionNumber
                    startNumber={startNumber[sectionId].startNumber}
                    questionId={examIDs(liveExamData)}
                    answerLogData={answerLog}
                  />
                )}
              </VStack>
              {isLoading && (
                <>
                  <NormalSkeleton
                    height={9}
                    width={'100%'}
                    borderRadius={'24px'}
                    isLoaded={!isLoading}
                    skeletonLength={1}
                  />
                  <ExamSkeleton skeletonLength={4} isLoaded={false} />
                </>
              )}

              <VStack gap={6}>
                {!isLoading &&
                  liveExamData?.map((question: QuestionType) => (
                    <ExamForm
                      startNumber={startNumber[sectionId].startNumber}
                      questionId={examIDs(liveExamData)}
                      question={question as unknown as QuestionType}
                      isChild={false}
                      px={10}
                      py={10}
                      key={`${question?.id}${question.has_child}`}
                      selectedData={answerLog ?? []}
                    />
                  ))}
              </VStack>
              {/* <Pagination
                pageCount={liveExamData?.page_count ?? 0}
                setOnClick={setCurrentPage}
                currentPage={current_page - 1}
              /> */}
              <Flex width={'100%'} justifyContent={'space-between'}>
                {sectionId > 0 && (
                  <Button
                    px={4}
                    variant={'outline'}
                    onClick={() => {
                      setSectionId((sectionId) => sectionId - 1);
                      localStorage.setItem(
                        pathWithTrailingSlash(LOCALSTORAGE_SECTION_KEY, {
                          exam_id: exam_id ?? '',
                        }),
                        `${sectionId - 1}`,
                      );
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
                        localStorage.setItem(
                          pathWithTrailingSlash(LOCALSTORAGE_SECTION_KEY, {
                            exam_id: exam_id ?? '',
                          }),
                          `${sectionId + 1}`,
                        );
                      }}
                    >
                      Next
                    </Button>
                  ) : (
                    <SubmitConfirmation />
                  )}
                </Flex>
              </Flex>
            </TabPanel>
          ))}
        </TabPanels>
      </Tabs>
    </VStack>
  );
};
