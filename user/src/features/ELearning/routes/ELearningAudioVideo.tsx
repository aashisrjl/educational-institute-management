import { HStack, Spinner, Text, VStack } from '@chakra-ui/react';
import { BreadCrumb } from '@eduPlatform/components/Elements/Breadcrumb';
import { SectionHead } from '@eduPlatform/components/Elements/Heading/SectionHead';
import { AppLayout } from '@eduPlatform/components/Elements/Layout/AppLayout';
import { NotFound } from '@eduPlatform/components/ErrorPage';
import { AudioVideoType, Materials } from '@eduPlatform/enum';
import { parseQueryString } from '@eduPlatform/utility/parseQueryString';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArtifactsSearch } from '../components/ArtifactsSearch';
import { AudioVideoList } from '../components/AudioVideoList';
import { MaterialsSearch } from '../components/MaterialsSearch';
import { useAudioVideo } from '../hooks/query/useAudioVideo';
import { ELearningParamsType, MaterialsSearchType } from '../types';
import { generateRoute } from '../utils/generateRoute';
import { Pagination } from '@eduPlatform/components/Elements/Pagination';
import { useState } from 'react';
import { artifactsSize } from '../constants';

const siteHeaderContent = {
  title: 'Keeping Everyone Updated',
  description: 'Unlock Your Management Future with Our challenging Courses!',
};

export const ELearningAudioVideo = () => {
  const location = useLocation();
  const [currentPage, setCurrentPage] = useState(0);

  const { id, type, hasSearchComponent, artifactsType } =
    location.state as ELearningParamsType;
  const searchData = parseQueryString(
    location?.search ?? '',
  ) as MaterialsSearchType;
  const { data: audioVideo, isLoading } = useAudioVideo({
    id: Number(id) !== 0 ? id : searchData?.entity_id,
    currentPage: currentPage + 1,
    entityType:
      Number(id) !== 0 ? type : searchData?.entity_type ?? Materials.course,
    title: searchData?.name,
    type: AudioVideoType[artifactsType as keyof typeof AudioVideoType],
    pageSize: artifactsSize,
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
          breadcrumb={['E_LEARNING']}
          additonalLinks={
            artifactsType === 'All'
              ? 'AUDIO_AND_VIDEO'
              : AudioVideoType[artifactsType as keyof typeof AudioVideoType]
          }
          onClickBackButton={() => navigate(generateRoute({ id, type }))}
        />
        <HStack width={'100%'} justifyContent={'space-between'}>
          <Text fontSize={'xl'} fontWeight={700} textTransform={'capitalize'}>
            {AudioVideoType[artifactsType as keyof typeof AudioVideoType]}
          </Text>

          {!hasSearchComponent && (
            <ArtifactsSearch
              type={
                artifactsType === 'All'
                  ? 'audio and video'
                  : AudioVideoType[artifactsType as keyof typeof AudioVideoType]
              }
            />
          )}
        </HStack>
      </VStack>
      <SectionHead
        caption={siteHeaderContent.description}
        title={siteHeaderContent.title}
        header={
          artifactsType === 'All'
            ? 'AUDIO VIDEO'
            : AudioVideoType[
                artifactsType as keyof typeof AudioVideoType
              ]?.toUpperCase() ?? ''
        }
      />
      <HStack
        gap={6}
        alignItems={'start'}
        flexDirection={{ base: 'column', xl: 'row' }}
        width={'100%'}
      >
        {hasSearchComponent && (
          <MaterialsSearch
            entity_type={
              AudioVideoType[artifactsType as keyof typeof AudioVideoType] ?? ''
            }
          />
        )}
        <VStack width={'100%'} justifyItems={'start'}>
          {isLoading ? (
            <Spinner />
          ) : !audioVideo?.artifacts?.length ? (
            <NotFound />
          ) : (
            <AudioVideoList
              audioVideo={audioVideo?.artifacts ?? []}
              isSearchHidden={!hasSearchComponent}
            />
          )}
        </VStack>
      </HStack>
      <Pagination
        currentPage={currentPage}
        pageCount={(audioVideo?.totalCount ?? 0) / artifactsSize}
        setOnClick={setCurrentPage}
      />
    </AppLayout>
  );
};
