import { Spinner, VStack } from '@chakra-ui/react';
import { NotFound } from '@eduPlatform/components/ErrorPage';
import { useExam } from '../../hooks/query/useExam';
import { ExamCardType } from '../../types';
import { ExamCard } from './ExamCard';
import { LandingExamType } from '@eduPlatform/enum';

export const ExamList = ({
  type,
}: {
  type: 'on' | 'ph' | LandingExamType.mock_exam;
}) => {
  const { data: examList, isLoading } = useExam({ type });

  return (
    <VStack gap={6} width={'100%'}>
      {isLoading ? (
        <Spinner />
      ) : !examList?.length ? (
        <NotFound />
      ) : (
        examList?.map((exam: ExamCardType, index: number) => (
          <ExamCard examData={exam} key={index} type={type} />
        ))
      )}
    </VStack>
  );
};
