import { HStack, Spinner, Text, VStack } from '@chakra-ui/react';
import { BreadCrumb } from '@eduPlatform/components/Elements/Breadcrumb';
import { SectionHead } from '@eduPlatform/components/Elements/Heading/SectionHead';
import { AppLayout } from '@eduPlatform/components/Elements/Layout/AppLayout';
import { Pagination } from '@eduPlatform/components/Elements/Pagination';
import { NotFound } from '@eduPlatform/components/ErrorPage';
import { Artifacts, Materials } from '@eduPlatform/enum';
import { parseQueryString } from '@eduPlatform/utility/parseQueryString';
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArtifactsSearch } from '../components/ArtifactsSearch';
import { Books } from '../components/Books';
import { MaterialsSearch } from '../components/MaterialsSearch';
import { useArtifactsQuery } from '../hooks/query/useArtifactsQuery';
import { ELearningParamsType, MaterialsSearchType } from '../types';
import { generateRoute } from '../utils/generateRoute';
import { artifactsSize } from '../constants';

const siteHeaderContent = {
  header: 'BOOKS',
  title: 'The Ultimate Guide to your Exam Preparation',
  description: 'Unlock Your Management Future with Our challenging Courses!',
};

export const ELearningBooks = () => {
  const location = useLocation();
  const [currentPage, setCurrentPage] = useState(0);
  const { id, type, hasSearchComponent } =
    location.state as ELearningParamsType;
  const searchData = parseQueryString(
    location?.search ?? '',
  ) as MaterialsSearchType;
  const { data: books, isLoading } = useArtifactsQuery({
    currentPage: currentPage + 1,
    id: Number(id) !== 0 ? id : searchData?.entity_id,
    entityType:
      Number(id) !== 0 ? type : searchData?.entity_type ?? Materials.course,
    type: Artifacts.book,
    title: searchData?.name,
  });
  const navigate = useNavigate();
  return (
    <AppLayout childContainerProps={{ alignItems: 'center', gap: 12 }}>
      <VStack w={'100%'} alignItems={'start'}>
        <BreadCrumb
          breadcrumb={['E_LEARNING', 'BOOKS']}
          onClickBackButton={() => navigate(generateRoute({ id, type }))}
        />
        <HStack width={'100%'} justifyContent={'space-between'}>
          <Text fontSize={'xl'} fontWeight={700}>
            Books
          </Text>

          {!hasSearchComponent && <ArtifactsSearch type="Books" />}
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
        {hasSearchComponent && <MaterialsSearch entity_type="Books" />}
        <VStack width={'100%'}>
          {isLoading ? (
            <Spinner />
          ) : !books?.artifacts?.length ? (
            <NotFound />
          ) : (
            <Books
              books={books?.artifacts ?? []}
              hideHeader={true}
              isNotExpandable={true}
            />
          )}
        </VStack>
      </HStack>
      <Pagination
        currentPage={currentPage}
        pageCount={(books?.totalCount ?? 0) / artifactsSize}
        setOnClick={setCurrentPage}
      />
    </AppLayout>
  );
};
