import { Button, HStack, Image, Text, VStack } from '@chakra-ui/react';
import { DocumentTextBlack } from '@eduPlatform/assets/svg';
import { AppLayout } from '@eduPlatform/components/Elements/Layout/AppLayout';
import { differenceInSeconds, parse } from 'date-fns';
import { Link, useLocation } from 'react-router-dom';
import { ExamComponent } from '../Components/ExamComponent';
import { ExamTimer } from '../Components/ExamTimer';
import { ExamState } from '../Components/type';
import { useAnswerSubmit } from '../hooks';
import { useGetLiveExamDetail } from '../hooks/query/useLiveExam';
import { EmptyData } from '@eduPlatform/assets/images';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import {
  ExamSkeleton,
  NormalSkeleton,
} from '@eduPlatform/components/Elements/Skeleton';

export const LiveExam = () => {
  const { exam_id } = useLocation().state as ExamState;
  const { data: exam_details, isLoading } = useGetLiveExamDetail(
    Number(exam_id),
  );
  const endTimeString = exam_details?.end_time.split('.')[0];
  const endTime = parse(endTimeString ?? '', 'HH:mm:ss', new Date());

  // Calculate the difference in seconds
  const difference = differenceInSeconds(endTime, new Date());

  const { mutateAsync: examSubmit } = useAnswerSubmit();

  const autoSubmitExam = async () => {
    await examSubmit({ exam: Number(exam_id) });
  };

  return (
    <AppLayout
      breadcrumb={['LIVE_EXAM']}
      breadcrumbText={exam_details?.name}
      hideBackButton
    >
      <VStack width={'100%'} alignItems={'start'}>
        <VStack alignItems={'start'}>
          <Text fontSize={'xl'} fontWeight={800}>
            Exam: {exam_details?.name} -{' '}
            {exam_details?.admission_test_details?.name}
          </Text>
          <HStack fontWeight={500} gap={6} flexWrap={'wrap'}>
            <HStack gap={2} color={'gray.700'}>
              <DocumentTextBlack />
              <Text>
                Full marks: {exam_details?.admission_test_details?.full_marks}
              </Text>
            </HStack>
            {!isLoading && !exam_details?.has_submitted && (
              <ExamTimer difference={difference} submitExam={autoSubmitExam} />
            )}
          </HStack>
        </VStack>
        {isLoading ? (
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
        ) : !exam_details?.has_submitted ? (
          <ExamComponent />
        ) : (
          <VStack width={'100%'}>
            <Image src={EmptyData} />
            <Text>Exam already submitted </Text>
            <Button as={Link} to={ROUTES.PROTECTED.generateFullPath('PROFILE')}>
              Go Home
            </Button>
          </VStack>
        )}
      </VStack>
    </AppLayout>
  );
};
