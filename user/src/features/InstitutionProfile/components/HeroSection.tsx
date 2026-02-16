import {
  Avatar,
  Box,
  Button,
  HStack,
  IconButton,
  Image,
  Text,
  VStack,
} from '@chakra-ui/react';
import {
  Bookmarked,
  BookmarkYellow,
  CalendarIcon,
  Call,
  Eye,
  LocationWhite,
  StarYellow,
} from '@eduPlatform/assets/svg';
import { Institutions } from '@eduPlatform/enum';
import { colors } from '@eduPlatform/theme';
import { imagePath } from '@eduPlatform/utility/imagePath';
import { format } from 'date-fns';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useInstitutionBookmarkForm } from '../hooks/form/useInstitutionBookmarkForm';
import {
  CollegeDetailType,
  CourseDetailType,
  InstitutionParamsType,
} from '../types';
import { CollegeApply } from './CollegeApply';
import { CollegeClaim } from './CollegeClaim';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { pathWithTrailingSlash } from '@eduPlatform/utility/generateRoutes';
import { useIsAuthentication } from '@eduPlatform/hooks/useAuthencation';
import { CourseCompare } from './CourseCompare';
import { useLocationParams } from '@eduPlatform/hooks/useLocationParams';

export const HeroSection = ({
  collegeData,
  courseData,
}: {
  collegeData?: CollegeDetailType;
  courseData?: CourseDetailType;
}) => {
  const { entity_type } = useLocationParams<InstitutionParamsType>([
    { key: 'entity_type', index: 0 },
  ]);
  const navigate = useNavigate();
  const [bookmarkId, setBookmarkId] = useState(collegeData?.bookmark_id);

  const bookmark = useInstitutionBookmarkForm({
    entity_type: entity_type ?? '',
    college_id: collegeData?.id ?? 0,
    bookmark_id: bookmarkId,
    setBookmarkId,
  });

  useEffect(() => {
    if (collegeData) {
      setBookmarkId(collegeData?.bookmark_id);
    }
  }, [collegeData]);
  const { data: isAuthenticated } = useIsAuthentication();
  return (
    <VStack
      position={'relative'}
      background={'gray.600'}
      width={'100%'}
      id="herosection"
    >
      <Box
        display={{ base: 'none', md: 'flex' }}
        width={'100%'}
        height={
          entity_type === Institutions.course
            ? '320px'
            : { base: '320px', lg: '420px' }
        }
      >
        {collegeData
          ? collegeData?.cover_image && (
              <Image
                src={imagePath(collegeData.cover_image)}
                objectFit="cover"
                width="100%"
                height="100%"
              />
            )
          : courseData?.cover_image && (
              <Image
                src={imagePath(courseData.cover_image)}
                objectFit="cover"
                width="100%"
                height="100%"
              />
            )}
      </Box>
      <HStack
        zIndex={1}
        pb={{ base: 5, md: 0 }}
        position={{ md: 'absolute' }}
        bg={'transparent'}
        mt={14}
        bottom={'6%'}
        px={{ base: 6, sm: 10, md: 24, lg: 28, xl: 32, '2xl': 56 }}
        color={'white'}
        width={'100%'}
        justifyContent={'space-between'}
        alignItems={{ base: 'start', lg: 'end' }}
        flexDirection={{ base: 'column', lg: 'row' }}
        flexWrap={'wrap'}
      >
        {collegeData && (
          <VStack
            alignItems={'start'}
            flexDirection={{ base: 'column', sm: 'row', lg: 'column' }}
            flexBasis={0}
          >
            <Avatar
              src={imagePath(collegeData?.logo)}
              size={{ base: 'md', md: 'lg' }}
              width={{ base: 16, xl: '86px' }}
              height={{ base: 16, xl: '86px' }}
            />
            <VStack alignItems={'start'}>
              <HStack
                gap={{ base: 2, md: 12 }}
                flexDirection={{ base: 'column', md: 'row' }}
                alignItems={{ base: 'start', md: 'center' }}
              >
                <HStack>
                  <Text
                    fontSize={{ lg: '2xl', '2xl': '3xl' }}
                    fontWeight={'bold'}
                    textTransform={'uppercase'}
                    whiteSpace={{ lg: 'nowrap' }}
                  >
                    {collegeData?.name}
                  </Text>
                  <IconButton
                    background={'primay.500'}
                    icon={
                      !bookmarkId ? (
                        <BookmarkYellow />
                      ) : (
                        <Bookmarked color={colors.yellowColor} />
                      )
                    }
                    onClick={bookmark}
                    aria-label="bookmarks"
                    variant={'ghost'}
                  />
                </HStack>
                {entity_type !== Institutions.school && (
                  <HStack fontSize={{ base: 'sm', '2xl': 'md' }}>
                    <Text>Ratings</Text>
                    <StarYellow />
                    <Text>
                      {Math.round(collegeData?.overall_average * 100) / 100}/5
                    </Text>
                  </HStack>
                )}
              </HStack>
              <VStack
                alignItems={'start'}
                fontSize={{ base: 'sm', '2xl': 'md' }}
              >
                {entity_type !== Institutions.university && (
                  <HStack>
                    <LocationWhite />
                    <Text>{collegeData?.address}</Text>
                  </HStack>
                )}
                <HStack>
                  <CalendarIcon color="white" />
                  <Text>
                    Established Date:{' '}
                    {collegeData?.estd_date
                      ? format(collegeData?.estd_date, 'yyyy') + ' ' + 'A.D.'
                      : ''}
                  </Text>
                </HStack>
                {collegeData?.contact_no && (
                  <HStack>
                    <Call color="white" />
                    <Text>{collegeData?.contact_no}</Text>
                  </HStack>
                )}

                <HStack>
                  <Eye />
                  <Text>{collegeData?.view_count} Views</Text>
                </HStack>
              </VStack>
            </VStack>
          </VStack>
        )}
        {courseData && (
          <VStack alignItems={'start'}>
            <HStack
              gap={{ base: 2, md: 12 }}
              flexDirection={{ base: 'column', md: 'row' }}
              alignItems={{ base: 'start', md: 'center' }}
            >
              <HStack width={'100%'}>
                <Text
                  fontSize={{ lg: '2xl', '2xl': '3xl' }}
                  fontWeight={'bold'}
                  textTransform={'uppercase'}
                  whiteSpace={{ lg: 'nowrap' }}
                >
                  {courseData?.name}
                </Text>
              </HStack>
            </HStack>
            <VStack alignItems={'start'} fontSize={{ base: 'sm', '2xl': 'md' }}>
              <Text>Course code: {courseData?.code}</Text>
              <Text>Course Level: {courseData?.course_level_name}</Text>
              <Text whiteSpace={'nowrap'}>
                University name: {courseData?.university_name}
              </Text>
            </VStack>
          </VStack>
        )}
        <HStack
          width={'100%'}
          flexBasis={0}
          gap={4}
          alignItems={{ base: 'center', md: 'end' }}
          justifyContent={
            Institutions.course ? 'end' : { base: 'center', md: 'end' }
          }
          flexWrap={{ base: 'wrap', lg: 'nowrap' }}
        >
          {courseData && (
            <CourseCompare name={courseData?.name} id={courseData.id} />
          )}
          {isAuthenticated && collegeData && <CollegeApply />}
          {collegeData &&
            !collegeData?.is_claimed &&
            entity_type !== Institutions.university && (
              <CollegeClaim id={collegeData?.id} />
            )}
          {isAuthenticated && collegeData && (
            <Button
              variant={'outline'}
              borderColor={'white'}
              color={'white'}
              onClick={() =>
                navigate(
                  pathWithTrailingSlash(
                    ROUTES.PROTECTED.generateFullPath('INSTITUTION_FORUMS'),
                    {
                      entity_type,
                      slug: collegeData?.slug,
                    },
                  ),
                )
              }
            >
              Forums
            </Button>
          )}
        </HStack>
      </HStack>
    </VStack>
  );
};
