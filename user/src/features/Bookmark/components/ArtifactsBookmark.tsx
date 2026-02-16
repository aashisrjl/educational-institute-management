import { Button, HStack, Spinner, Text, VStack } from '@chakra-ui/react';
import {
  NoteText,
  PlayCircleOutlined,
  Star,
  Volume,
} from '@eduPlatform/assets/svg';
import { Pagination } from '@eduPlatform/components/Elements/Pagination';
import { ScrollToTop } from '@eduPlatform/components/Elements/ScrollToTop';
import { NotFound } from '@eduPlatform/components/ErrorPage';
import { AudioVideoType } from '@eduPlatform/enum';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { colors } from '@eduPlatform/theme';
import { parseQueryString } from '@eduPlatform/utility/parseQueryString';
import { useState } from 'react';
import { generatePath, useLocation, useNavigate } from 'react-router-dom';
import { bookmarksSize } from '../constants';
import { useGetInstitutionBookmark } from '../hooks';
import { SearchBookmarkType } from '../type';
import { DeleteBookmark } from './DeleteBookmark';

export const ArtifactsBookmark = () => {
  const navigate = useNavigate();

  const [currentPage, setCurrentPage] = useState(0);
  const search = useLocation().search ?? '';
  const { name } = parseQueryString(search) ?? ('' as SearchBookmarkType);

  const { data: artifactsList, isLoading } = useGetInstitutionBookmark(
    'artifacts',
    currentPage + 1,
    name,
  );
  return (
    <VStack width={'100%'}>
      <VStack gap={5} width={'100%'} pt={4}>
        <ScrollToTop state={currentPage} />
        {isLoading ? (
          <Spinner />
        ) : !artifactsList?.institutions?.length ? (
          <NotFound />
        ) : (
          artifactsList?.institutions?.map(({ id, entity_details }) => (
            <VStack
              boxShadow={`1px 3px 22px 0px ${colors.cardShadowColor}`}
              p={4}
              borderRadius={'16px'}
              width={'100%'}
              alignItems={'start'}
              gap={4}
              textStyle={'cardContent'}
              key={id}
            >
              <HStack>
                <Text fontWeight={800} color={'gray.700'}>
                  {entity_details?.title}
                </Text>
              </HStack>
              <VStack>
                <HStack
                  width={'100%'}
                  justifyContent={'start'}
                  fontSize={'sm'}
                  flexWrap={'wrap'}
                >
                  <NoteText color="#4A5568" />
                  <Text fontWeight={600}>Description:</Text>
                  <Text noOfLines={1}>{entity_details.description}</Text>
                </HStack>
                <HStack
                  width={'100%'}
                  justifyContent={'start'}
                  fontSize={'sm'}
                  flexWrap={'wrap'}
                >
                  <Star color="#4A5568" />
                  <Text fontWeight={600}>Type:</Text>
                  <Text noOfLines={1}>{entity_details.type}</Text>
                </HStack>
              </VStack>
              <HStack justifyContent={'end'} width={'100%'}>
                <Button
                  leftIcon={
                    entity_details.type === AudioVideoType.Video ? (
                      <PlayCircleOutlined color="white" />
                    ) : (
                      <Volume color="white" />
                    )
                  }
                  px={4}
                  onClick={async () => {
                    navigate(
                      generatePath(
                        ROUTES.PROTECTED.generateFullPath('AUDIO_VIDEO_DETAIL'),
                        {
                          entity_id: entity_details?.entity_id,
                          id: entity_details?.id,
                          type: entity_details?.entity_type,
                        },
                      ),
                    );
                  }}
                >
                  Play Now
                </Button>
                <DeleteBookmark bookmark_id={id} entityType={'artifacts'} />
              </HStack>
            </VStack>
          ))
        )}
      </VStack>
      <Pagination
        currentPage={currentPage}
        pageCount={(artifactsList?.totalCount ?? 0) / bookmarksSize}
        setOnClick={setCurrentPage}
      />
    </VStack>
  );
};
