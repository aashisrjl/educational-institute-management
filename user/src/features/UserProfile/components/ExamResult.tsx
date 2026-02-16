import { CloseButton, Spinner, VStack } from '@chakra-ui/react';
import { ResultCard } from './ResultCard';
import { useResultListQuery } from '../hooks/query/useResultQuery';
import { DashboardSearchType, ResultType } from '../type';
import { NotFound } from '@eduPlatform/components/ErrorPage';
import FormControl from '@eduPlatform/components/Elements/Form/FormControl';
import { useDashboardSearchForm } from '../hooks/form/useDashboardSearchForm';
import { Search } from '@eduPlatform/assets/svg';
import { useAddSearchParams } from '@eduPlatform/hooks/useAddSearchParams';
import { useDebounce } from 'react-use';
import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { parseQueryString } from '@eduPlatform/utility/parseQueryString';

export const ExamResultList = () => {
  const { searchFormMethods } = useDashboardSearchForm();
  const search = useLocation().search;
  const { name } = parseQueryString(search) ?? ('' as DashboardSearchType);
  const { data: result_list, isLoading } = useResultListQuery(name);
  const { addSearchParams, deleteSearchParams } = useAddSearchParams();
  const [loading, setLoading] = useState(false);
  const [,] = useDebounce(
    () => {
      if (searchFormMethods.watch('name')) {
        addSearchParams({
          name: searchFormMethods.watch('name'),
        });
      } else {
        searchFormMethods.reset({
          name: '',
        });
        deleteSearchParams('name');
      }
      setLoading(false);
    },
    500,
    [searchFormMethods.watch('name')],
  );
  return (
    <VStack gap={6} width={'100%'}>
      <VStack width={'100%'} as={'form'} onChange={() => setLoading(true)}>
        <FormControl
          inputControl="input"
          control={searchFormMethods.control}
          name="name"
          hasBorder
          borderColor={'gray.300'}
          leftElement={<Search />}
          placeholder="Search ..."
          rightElement={
            !!name && (
              <CloseButton
                position={'absolute'}
                zIndex={10}
                right={0}
                height={'100%'}
                onClick={() => {
                  searchFormMethods.reset({
                    name: '',
                  });
                  deleteSearchParams('name');
                }}
              />
            )
          }
        />
      </VStack>
      {isLoading || loading ? (
        <Spinner />
      ) : !result_list?.length ? (
        <NotFound />
      ) : (
        result_list?.map((result: ResultType, index) => (
          <ResultCard {...result} key={index} />
        ))
      )}
    </VStack>
  );
};
