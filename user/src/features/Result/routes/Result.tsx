import { Flex, Spinner, Text } from '@chakra-ui/react';
import { AppLayout } from '@eduPlatform/components/Elements/Layout/AppLayout';
import { useLocation } from 'react-router-dom';
import { ExamResult } from '../components/ExamResult';
import { ResultNotFound } from '../components/ResutNotFound';
import { ResultState } from '../components/type';
import { useResultQuery } from '../hooks';

export const Result = () => {
  const { result_id } = useLocation().state as ResultState;

  const { data: result_data, isLoading } = useResultQuery(result_id);
  return (
    <AppLayout breadcrumb={['RESULT']}>
      <Text fontSize={'xl'} fontWeight={800}>
        Result: {result_data?.exam_name}
      </Text>
      <Flex pt={10} justifyContent={'center'} width={'100%'}>
        {isLoading ? (
          <Spinner />
        ) : result_data ? (
          <ExamResult result={result_data} />
        ) : (
          <ResultNotFound />
        )}
      </Flex>
    </AppLayout>
  );
};
