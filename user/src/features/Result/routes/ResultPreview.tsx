import { Button, Flex, HStack, Text, VStack } from '@chakra-ui/react';
import { DocumentTextBlack } from '@eduPlatform/assets/svg';
import { AppLayout } from '@eduPlatform/components/Elements/Layout/AppLayout';
import {
  ExamSkeleton,
  NormalSkeleton,
} from '@eduPlatform/components/Elements/Skeleton';
import { useLocation, useNavigate } from 'react-router-dom';
import { QuestionPreview } from '../components/QuestionPreview';
import { ResultQuestionNumber } from '../components/ResultQuestionNumber';
import { ResultState } from '../components/type';
import { useResultPreviewQuery } from '../hooks';
import { ResultPreviewDataType } from '../type';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { useEffect, useState } from 'react';
import { useBookmarkClick } from '@eduPlatform/features/Exam';

const allQuestionData = (data: ResultPreviewDataType[]) => {
  const questions = data.map((questionData) => {
    if (questionData.has_child && questionData.children) {
      return questionData.children.map((child) => child);
    }
    return questionData;
  });
  return questions.flat();
};

export const ResultPreview = () => {
  const { full_marks, marks_obtained, exam_name, exam_id, question_set_id } =
    useLocation().state as ResultState;
  const { data: resultDataPreview, isLoading } = useResultPreviewQuery(
    exam_id,
    question_set_id,
  );

  const [bookmarks, setBookMarks] = useState<Record<number, number>>({});
  const questionData = resultDataPreview && allQuestionData(resultDataPreview);
  const { onBookmarkClick } = useBookmarkClick({ bookmarks, setBookMarks });
  const navigate = useNavigate();

  useEffect(() => {
    if (questionData) {
      setBookMarks(
        questionData
          .filter((item) => item.bookmark_id)
          .reduce(
            (acc, { id, bookmark_id }) => {
              acc[id] = bookmark_id;
              return acc;
            },
            {} as Record<number, number>,
          ),
      );
    }
  }, [resultDataPreview]);
  return (
    <AppLayout breadcrumb={['RESULTPREVIEW']}>
      <VStack width={'100%'} alignItems={'start'} gap={6}>
        <VStack alignItems={'start'}>
          <Text fontSize={'xl'} fontWeight={800}>
            Result: {exam_name}
          </Text>
          <HStack fontWeight={500} gap={6}>
            <HStack display={'flex'} gap={2} color={'gray.700'}>
              <DocumentTextBlack />
              <Text>Full marks: {full_marks}</Text>
            </HStack>
            <HStack display={'flex'} gap={2} color={'gray.700'}>
              <DocumentTextBlack />
              <Text>Marks obtained: {marks_obtained}</Text>
            </HStack>
          </HStack>
        </VStack>
        <VStack width={'100%'} alignItems={'start'} gap={6}>
          <VStack alignItems={'start'} width={'100%'} gap={4}>
            <Text fontWeight={500}>Question Number</Text>
            {resultDataPreview && questionData && (
              <ResultQuestionNumber resultDataPreview={questionData} />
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

          <VStack gap={6} width={'100%'}>
            {questionData &&
              resultDataPreview?.map((question: ResultPreviewDataType) => (
                <QuestionPreview
                  questionLists={questionData}
                  question={question}
                  isChild={false}
                  px={10}
                  py={10}
                  isBookmarked={!!bookmarks[question.id]}
                  key={`${question?.id}${question.has_child}`}
                  onBookMarkClick={onBookmarkClick}
                />
              ))}
          </VStack>
        </VStack>
      </VStack>
      <Flex width={'100%'} justifyContent={'end'}>
        <Button
          variant={'outline'}
          onClick={() => {
            navigate(ROUTES.PROTECTED.generateFullPath('PROFILE'), {
              // Navigating to result section
              state: 2,
            });
          }}
        >
          Go Home
        </Button>
      </Flex>
    </AppLayout>
  );
};
