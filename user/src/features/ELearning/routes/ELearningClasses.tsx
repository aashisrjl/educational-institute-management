import { HStack, Spinner, Text, VStack } from '@chakra-ui/react';
import { BreadCrumb } from '@eduPlatform/components/Elements/Breadcrumb';
import { SectionHead } from '@eduPlatform/components/Elements/Heading/SectionHead';
import { AppLayout } from '@eduPlatform/components/Elements/Layout/AppLayout';
import { NotFound } from '@eduPlatform/components/ErrorPage';
import { Materials } from '@eduPlatform/enum';
import { parseQueryString } from '@eduPlatform/utility/parseQueryString';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArtifactsSearch } from '../components/ArtifactsSearch';
import { LiveClasses } from '../components/LiveClasses';
import { MaterialsSearch } from '../components/MaterialsSearch';
import { useLiveClassesQuery } from '../hooks/query/useLiveClassQuery';
import { ELearningParamsType, MaterialsSearchType } from '../types';
import { generateRoute } from '../utils/generateRoute';
import { Pagination } from '@eduPlatform/components/Elements/Pagination';
import { useState } from 'react';
import { artifactsSize } from '../constants';

const siteHeaderContent = {
  header: ' Live classes',
  title: 'Keeping Everyone Updated',
  description: 'Unlock Your Management Future with Our challenging Courses!',
};

export const ELearningClasses = () => {
  const location = useLocation();
  const [currentPage, setCurrentPage] = useState(0);
  const { id, type, hasSearchComponent } =
    location.state as ELearningParamsType;
  const searchData = parseQueryString(
    location?.search ?? '',
  ) as MaterialsSearchType;
  const { data: live_classes, isLoading } = useLiveClassesQuery({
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
          breadcrumb={['E_LEARNING', 'LIVE_CLASSES']}
          onClickBackButton={() => navigate(generateRoute({ id, type }))}
        />
        <HStack width={'100%'} justifyContent={'space-between'}>
          <Text fontSize={'xl'} fontWeight={700}>
            Live classes
          </Text>
          {!hasSearchComponent && <ArtifactsSearch type="Live class" />}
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
      >
        {hasSearchComponent && <MaterialsSearch entity_type="Live classes" />}
        <VStack>
          {isLoading ? (
            <Spinner />
          ) : !live_classes?.artifacts?.length ? (
            <NotFound />
          ) : (
            <LiveClasses
              liveClasses={live_classes?.artifacts ?? []}
              hideHeader={true}
              isSearchHidden={!hasSearchComponent}
              isNotExpandable={true}
            />
          )}
        </VStack>
      </HStack>
      <Pagination
        currentPage={currentPage}
        pageCount={(live_classes?.totalCount ?? 0) / artifactsSize}
        setOnClick={setCurrentPage}
      />
    </AppLayout>
  );
};
