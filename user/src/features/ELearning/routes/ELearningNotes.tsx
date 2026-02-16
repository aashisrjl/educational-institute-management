import { HStack, Spinner, Text, VStack } from '@chakra-ui/react';
import { BreadCrumb } from '@eduPlatform/components/Elements/Breadcrumb';
import { SectionHead } from '@eduPlatform/components/Elements/Heading/SectionHead';
import { AppLayout } from '@eduPlatform/components/Elements/Layout/AppLayout';
import { NotFound } from '@eduPlatform/components/ErrorPage';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArtifactsSearch } from '../components/ArtifactsSearch';
import { MaterialsSearch } from '../components/MaterialsSearch';
import { Notes } from '../components/Notes';
import { useNotesQuery } from '../hooks/query/useArtifactsQuery';
import { ELearningParamsType, MaterialsSearchType } from '../types';
import { generateRoute } from '../utils/generateRoute';
import { parseQueryString } from '@eduPlatform/utility/parseQueryString';
import { Materials } from '@eduPlatform/enum';
import { useState } from 'react';
import { Pagination } from '@eduPlatform/components/Elements/Pagination';
import { artifactsSize } from '../constants';

const siteHeaderContent = {
  header: 'Notes',
  title: 'Discover our Featured Notes',
  description:
    'Discover the most Popular Colleges, Universities, and Schools for Your Future Success',
};

export const ELearningNotes = () => {
  const location = useLocation();
  const [currentPage, setCurrentPage] = useState(0);
  const { id, type, hasSearchComponent } =
    location.state as ELearningParamsType;
  const searchData = parseQueryString(
    location?.search ?? '',
  ) as MaterialsSearchType;
  const { data: notes, isLoading } = useNotesQuery({
    id: Number(id) !== 0 ? id : searchData?.entity_id,
    entityType:
      Number(id) !== 0 ? type : searchData?.entity_type ?? Materials.course,
    name: searchData?.name,
    currentPage: currentPage + 1,
  });

  const navigate = useNavigate();
  return (
    <AppLayout childContainerProps={{ alignItems: 'center', gap: 12 }}>
      <VStack w={'100%'} alignItems={'start'}>
        <BreadCrumb
          breadcrumb={['E_LEARNING', 'NOTES']}
          onClickBackButton={() => navigate(generateRoute({ id, type }))}
        />
        <HStack width={'100%'} justifyContent={'space-between'}>
          <Text fontSize={'xl'} fontWeight={700}>
            Notes
          </Text>
          {!hasSearchComponent && <ArtifactsSearch type="Notes" />}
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
        width={'100%'}
        flexDirection={{ base: 'column', xl: 'row' }}
      >
        {hasSearchComponent && <MaterialsSearch entity_type="Notes" />}
        <VStack>
          {isLoading ? (
            <Spinner />
          ) : !notes?.artifacts?.length ? (
            <NotFound />
          ) : (
            <Notes
              notes={notes?.artifacts ?? []}
              hideHeader={true}
              isSearchHidden={!hasSearchComponent}
              isNotExpandable={true}
            />
          )}
        </VStack>
      </HStack>
      <Pagination
        currentPage={currentPage}
        pageCount={(notes?.totalCount ?? 0) / artifactsSize}
        setOnClick={setCurrentPage}
      />
    </AppLayout>
  );
};
