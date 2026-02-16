import { Spinner, VStack } from '@chakra-ui/react';
import { NotFound } from '@eduPlatform/components/ErrorPage';
import { useResults } from '../../hooks/query/useExam';
import { ExamCardType } from '../../types';
import { ExamCard } from './ExamCard';
import { LandingExamType } from '@eduPlatform/enum';

export const ResultList = () => {
  const { data: resultList, isLoading } = useResults();

  return (
    <VStack gap={6} width={'100%'}>
      {isLoading ? (
        <Spinner />
      ) : !resultList?.length ? (
        <NotFound />
      ) : (
        resultList?.map((exam: ExamCardType, index: number) => (
          <ExamCard
            examData={exam}
            key={index}
            type={LandingExamType.results}
          />
        ))
      )}
    </VStack>
  );
};
