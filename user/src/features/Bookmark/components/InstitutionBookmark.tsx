import {
  Avatar,
  Box,
  Button,
  HStack,
  ListItem,
  Spinner,
  Text,
  UnorderedList,
  VStack,
} from '@chakra-ui/react';
import {
  CalendarIcon,
  Export,
  Eye,
  Location,
  NoteText,
} from '@eduPlatform/assets/svg';
import { Pagination } from '@eduPlatform/components/Elements/Pagination';
import { ScrollToTop } from '@eduPlatform/components/Elements/ScrollToTop';
import { NotFound } from '@eduPlatform/components/ErrorPage';
import { Institutions } from '@eduPlatform/enum';
import { useViewCountInstitutions } from '@eduPlatform/features/InstitutionProfile';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { colors } from '@eduPlatform/theme';
import { imagePath } from '@eduPlatform/utility/imagePath';
import { parseQueryString } from '@eduPlatform/utility/parseQueryString';
import { format } from 'date-fns';
import { useState } from 'react';
import { generatePath, useLocation, useNavigate } from 'react-router-dom';
import { bookmarksSize } from '../constants';
import { useGetInstitutionBookmark } from '../hooks';
import { SearchBookmarkType } from '../type';
import { DeleteBookmark } from './DeleteBookmark';

export const InstitutionBookmark = ({ entityType }: { entityType: string }) => {
  const navigate = useNavigate();

  const [currentPage, setCurrentPage] = useState(0);
  const search = useLocation().search ?? '';
  const { name } = parseQueryString(search) ?? ('' as SearchBookmarkType);

  const { data: institutionList, isLoading } = useGetInstitutionBookmark(
    entityType,
    currentPage + 1,
    name,
  );
  const { mutateAsync: updateViewCounts } = useViewCountInstitutions();

  return (
    <VStack width={'100%'}>
      <VStack gap={5} width={'100%'} pt={4}>
        <ScrollToTop state={currentPage} />
        {isLoading ? (
          <Spinner />
        ) : !institutionList?.institutions?.length ? (
          <NotFound />
        ) : (
          institutionList?.institutions?.map(({ id, entity_details }) => (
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
                <Avatar
                  src={imagePath(
                    entity_details?.institution_detail?.logo ?? '',
                  )}
                  size={'md'}
                  boxShadow={`0px 4px 24px 0px ${colors.cardShadowColor}`}
                />
                <Text fontWeight={800} color={'gray.700'}>
                  {entity_details.name}
                </Text>
              </HStack>
              <HStack width={'100%'}>
                <HStack
                  justifyContent={'start'}
                  fontSize={{ base: 'sm', '2xl': 'md' }}
                  flexWrap={'wrap'}
                >
                  {entityType !== Institutions.university && (
                    <HStack>
                      <Location color="#4A5568" />
                      <Text>{entity_details.address}</Text>
                    </HStack>
                  )}
                  <HStack>
                    <CalendarIcon color="#4A5568" />
                    <Text>
                      Established Date:{' '}
                      {entity_details?.institution_detail?.estd_date
                        ? format(
                            entity_details?.institution_detail?.estd_date,
                            'dd MMM yyyy',
                          ) +
                          ' ' +
                          'A.D.'
                        : ''}
                    </Text>
                  </HStack>
                  <HStack>
                    <Eye color="#4A5568" />
                    <Text>
                      {entity_details?.institution_detail?.view_count} Views
                    </Text>
                  </HStack>
                </HStack>
              </HStack>
              {(!!entity_details?.courses?.length ||
                !!entity_details?.programs?.length) && (
                <HStack gap={4} alignItems={'start'} width={'100%'}>
                  <HStack gap={2}>
                    <NoteText />
                    <Text fontWeight={500}>
                      {entityType !== Institutions.school
                        ? 'Courses'
                        : 'Programs'}
                      :
                    </Text>
                  </HStack>
                  <UnorderedList
                    display={'flex'}
                    gap={2}
                    m={0}
                    px={1}
                    color={'secondaryColor'}
                    textStyle={'cardContent'}
                    flexWrap={'wrap'}
                    fontWeight={500}
                  >
                    {entity_details?.courses?.map((course, index) => (
                      <ListItem
                        display={'flex'}
                        key={course + index}
                        alignItems={'center'}
                        gap={1}
                      >
                        <Box
                          width={'6px'}
                          height={'6px'}
                          rounded={'full'}
                          background={'secondaryColor'}
                          flexShrink={0}
                        ></Box>
                        <Text
                          noOfLines={1}
                          wordBreak={'break-all'}
                          whiteSpace={'wrap'}
                        >
                          {course}
                        </Text>
                      </ListItem>
                    ))}
                    {entity_details?.programs?.map((course, index) => (
                      <ListItem
                        display={'flex'}
                        key={course + index}
                        alignItems={'center'}
                        flexWrap={'wrap'}
                        gap={1}
                      >
                        <Box
                          width={'6px'}
                          height={'6px'}
                          rounded={'full'}
                          background={'secondaryColor'}
                          flexShrink={0}
                        ></Box>
                        <Text
                          noOfLines={1}
                          wordBreak={'break-all'}
                          whiteSpace={'wrap'}
                        >
                          {course}
                        </Text>
                      </ListItem>
                    ))}
                  </UnorderedList>
                </HStack>
              )}
              <HStack justifyContent={'end'} width={'100%'}>
                <Button
                  leftIcon={<Export />}
                  onClick={async () => {
                    await updateViewCounts({
                      entity_id: entity_details?.slug,
                      entity_type: entityType,
                    });
                    navigate(
                      generatePath(
                        entityType === Institutions.college
                          ? ROUTES.INSTITUTION.COLLEGE_PROFILE
                          : entityType === Institutions.university
                            ? ROUTES.INSTITUTION.UNIVERSITY_PROFILE
                            : ROUTES.INSTITUTION.SCHOOL_PROFILE,
                        {
                          entity_type: entityType,
                          slug: entity_details?.slug,
                        },
                      ),
                    );
                  }}
                >
                  Go to page
                </Button>
                <DeleteBookmark bookmark_id={id} entityType={entityType} />
              </HStack>
            </VStack>
          ))
        )}
      </VStack>
      <Pagination
        currentPage={currentPage}
        pageCount={(institutionList?.totalCount ?? 0) / bookmarksSize}
        setOnClick={setCurrentPage}
      />
    </VStack>
  );
};
