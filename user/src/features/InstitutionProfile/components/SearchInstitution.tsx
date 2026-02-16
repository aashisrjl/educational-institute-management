import { Button, HStack, Spinner, VStack } from '@chakra-ui/react';
import { generatePath, useNavigate, useSearchParams } from 'react-router-dom';
import { Institutions } from '@eduPlatform/enum';
import { memo, useEffect, useMemo } from 'react';
import { useSearchInstitutionForm } from '../hooks/form/useSearchInstitution';
import { useGetFilters } from '../hooks/query/useCourseList';
import { FilterList } from './FilterList';
import FormControl from '@eduPlatform/components/Elements/Form/FormControl';
import {
  collegeFilterKey,
  courseFilterKey,
  schoolFilterKey,
  universityListKey,
} from '../constants';
import { resetNestedValues } from '@eduPlatform/utility/resetNestedValues';
import {
  extractBooleanParams,
  multipleParams,
} from '@eduPlatform/utility/parseQueryString';
import { SearchCollegeType } from '../types';
import { ROUTES } from '@eduPlatform/routes/routes.constant';

type InstitutionSearchProps = {
  entityType: string;
  resetPage: () => void;
};

const MemoFilterList = memo(FilterList);

export const InsitutionSearch = ({
  entityType,
  resetPage,
}: InstitutionSearchProps) => {
  const { searchFormMethods, initialValues } = useSearchInstitutionForm();
  const [searchParams, setSearchParams] = useSearchParams();
  const { data: filterList, isLoading } = useGetFilters(entityType);

  const navigate = useNavigate();

  const filterData = useMemo(() => {
    switch (entityType) {
      case Institutions.course:
        return courseFilterKey;
      case Institutions.college:
        return collegeFilterKey;
      case Institutions.school:
        return schoolFilterKey;
      default:
        return universityListKey;
    }
  }, [entityType]);

  const clearParams = () => {
    setSearchParams();
    resetPage();
    const resetValues = resetNestedValues(
      initialValues,
      searchFormMethods.watch,
    );
    searchFormMethods.reset({ ...resetValues, name: '' });
  };

  const isEmpty = useMemo(() => !Array.from(searchParams.entries()).length, []);

  useEffect(() => {
    if (isEmpty) {
      const resetValues = resetNestedValues(
        initialValues,
        searchFormMethods.watch,
      );
      searchFormMethods.reset({ ...resetValues, name: '' });
    } else {
      const queryParams = extractBooleanParams(
        searchParams,
        Object.keys(initialValues),
      );
      searchFormMethods.reset({ ...queryParams, name: '' });
    }
  }, [entityType]);

  const onChange = (searchValues: SearchCollegeType) => {
    const queryParams = multipleParams(searchValues);
    const routePath =
      entityType === Institutions.course
        ? ROUTES.INSTITUTION.COURSE_LIST
        : generatePath(ROUTES.INSTITUTION.INSTITUTION_LIST, {
            entity_type: entityType,
          });
    resetPage();
    navigate(`${routePath}${queryParams ? `?${queryParams}` : ''}`);
  };

  return (
    <VStack
      as={'form'}
      pr={2}
      py={4}
      borderRightWidth={{ xl: 1 }}
      alignItems="start"
      width={{ base: '100%', xl: '25%' }}
      height="100%"
      onChange={searchFormMethods.handleSubmit(onChange)}
    >
      <FormControl
        inputControl="input"
        name="name"
        control={searchFormMethods.control}
        hasBorder
        placeholder={`Search ${entityType}`}
      />

      {isLoading ? (
        <VStack w="100%">
          <Spinner />
        </VStack>
      ) : (
        <VStack w="100%">
          {filterData.map(
            (
              {
                dataKey,
                label,
                fieldName,
                hasSearch,
                searchFieldName,
                checkBoxData,
              },
              index,
            ) =>
              filterList && (
                <MemoFilterList
                  filterList={
                    filterList[dataKey as keyof typeof filterList] ?? []
                  }
                  hasSearch={hasSearch}
                  searchKey={searchFieldName}
                  label={label}
                  checkBoxData={checkBoxData}
                  queryKey={fieldName}
                  key={checkBoxData?.value + checkBoxData?.label + index}
                  control={searchFormMethods.control}
                />
              ),
          )}
        </VStack>
      )}

      <HStack w="100%" justifyContent="end" gap={4}>
        <Button
          variant="ghost"
          onClick={clearParams}
          p={0}
          fontSize="sm"
          color="gray.600"
          textDecoration="underline"
        >
          Clear All
        </Button>
      </HStack>
    </VStack>
  );
};
