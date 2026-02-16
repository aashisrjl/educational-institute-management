import { HStack, Spinner, Text, VStack } from '@chakra-ui/react';
import { BreadCrumb } from '@eduPlatform/components/Elements/Breadcrumb';
import { SectionHead } from '@eduPlatform/components/Elements/Heading/SectionHead';
import { AppLayout } from '@eduPlatform/components/Elements/Layout/AppLayout';
import { Artifacts, Materials } from '@eduPlatform/enum';
import { parseQueryString } from '@eduPlatform/utility/parseQueryString';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArtifactsSearch } from '../components/ArtifactsSearch';
import { MaterialsSearch } from '../components/MaterialsSearch';
import { QuestionSets } from '../components/QuestionSet';
import { useArtifactsQuery } from '../hooks/query/useArtifactsQuery';
import { ELearningParamsType, MaterialsSearchType } from '../types';
import { NotFound } from '@eduPlatform/components/ErrorPage';
import { generateRoute } from '../utils/generateRoute';
import { useState } from 'react';
import { Pagination } from '@eduPlatform/components/Elements/Pagination';
import { artifactsSize } from '../constants';

const siteHeaderContent = {
  header: 'QUESTIONS AND SOLUTIONS',
  title: 'Keeping Everyone Updated',
  description: 'Unlock Your Management Future with Our challenging Courses!',
};

export const ELearningQuestions = () => {
  const location = useLocation();
  const [currentPage, setCurrentPage] = useState(0);
  const { id, type, hasSearchComponent } =
    location.state as ELearningParamsType;
  const searchData = parseQueryString(
    location?.search ?? '',
  ) as MaterialsSearchType;
  const { data: questionSets, isLoading } = useArtifactsQuery({
    id: Number(id) !== 0 ? id : searchData?.entity_id,
    entityType:
      Number(id) !== 0 ? type : searchData?.entity_type ?? Materials.course,
    title: searchData?.name,
    type: Artifacts.qs_soln,
    currentPage: currentPage + 1,
  });

  const navigate = useNavigate();
  return (
    <AppLayout
      childContainerProps={{
        alignItems: 'center',
        gap: 12,
      }}
    >
      <VStack w={'100%'} alignItems={'start'}>
        <BreadCrumb
          breadcrumb={['E_LEARNING', 'QUESTION_SETS']}
          onClickBackButton={() => navigate(generateRoute({ id, type }))}
        />
        <HStack width={'100%'} justifyContent={'space-between'}>
          <Text fontSize={'xl'} fontWeight={700}>
            Questions and solutions
          </Text>

          {!hasSearchComponent && <ArtifactsSearch type="Question sets" />}
        </HStack>
      </VStack>
      <SectionHead
        caption={siteHeaderContent.description}
        title={siteHeaderContent.title}
        header={siteHeaderContent.header}
      />
      <HStack
        gap={6}
        alignItems={'start'}
        flexDirection={{ base: 'column', xl: 'row' }}
        width={'100%'}
      >
        {hasSearchComponent && (
          <MaterialsSearch entity_type="Question and solutions" />
        )}
        <VStack width={'100%'} justifyItems={'start'}>
          {isLoading ? (
            <Spinner />
          ) : !questionSets?.artifacts?.length ? (
            <NotFound />
          ) : (
            <QuestionSets
              questionSetSolution={questionSets?.artifacts ?? []}
              hideHeader={true}
              isSearchHidden={!hasSearchComponent}
              isNotExpandable={true}
            />
          )}
        </VStack>
      </HStack>
      <Pagination
        currentPage={currentPage}
        pageCount={(questionSets?.totalCount ?? 0) / artifactsSize}
        setOnClick={setCurrentPage}
      />
    </AppLayout>
  );
};
