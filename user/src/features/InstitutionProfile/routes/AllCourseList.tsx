import {
  Box,
  Card,
  CardBody,
  Flex,
  Heading,
  Hide,
  HStack,
  Show,
  SimpleGrid,
  Spinner,
  Text,
  VStack,
} from '@chakra-ui/react';
import { AffiliationIcon } from '@eduPlatform/assets/svg/AffiliationIcon';
import { LearnMoreButton } from '@eduPlatform/components/Elements/Button/More';
import { AppLayout } from '@eduPlatform/components/Elements/Layout/AppLayout';
import { Pagination } from '@eduPlatform/components/Elements/Pagination';
import { ScrollToTop } from '@eduPlatform/components/Elements/ScrollToTop';
import { NotFound } from '@eduPlatform/components/ErrorPage';
import { Institutions } from '@eduPlatform/enum';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { IAPIPaginationResponseWithData } from '@eduPlatform/types';
import { parseQueryString } from '@eduPlatform/utility/parseQueryString';
import { useState } from 'react';
import { generatePath, useLocation, useNavigate } from 'react-router-dom';
import { InsitutionSearch } from '../components/SearchInstitution';
import { useAllCourseList } from '../hooks/query/useCourseCompare';
import { CourseListType } from '../types';
import { DrawerComponents } from '@eduPlatform/components/Elements/Drawer';

export const AllCourseList = () => {
  const search = useLocation().search;
  const searchData = parseQueryString(search ?? '');
  const navigate = useNavigate();
  const [page, setCurrentPage] = useState(0);
  const { data: courseList, isLoading } = useAllCourseList<
    IAPIPaginationResponseWithData<CourseListType[]>
  >({
    search: searchData,
    page: search ? 1 : page + 1,
    pageSize: 10,
  });

  return (
    <AppLayout breadcrumb={['COURSE_LIST']} childContainerProps={{ gap: 6 }}>
      <ScrollToTop state={page} />
      <Text fontSize={'2xl'} fontWeight={700}>
        Top Educational Courses
      </Text>
      <HStack
        gap={6}
        width={'100%'}
        alignItems={'start'}
        flexWrap={{ base: 'wrap', xl: 'nowrap' }}
      >
        <Show above="xl">
          <InsitutionSearch
            entityType={Institutions.course}
            resetPage={() => setCurrentPage(0)}
          />
        </Show>
        <VStack gap={5} width={'100%'}>
          <Box alignSelf={'end'}>
            <Hide above="xl">
              <DrawerComponents
                buttonText="Filter"
                children={
                  <InsitutionSearch
                    entityType={Institutions.course}
                    resetPage={() => setCurrentPage(0)}
                  />
                }
              />
            </Hide>
          </Box>
          {isLoading ? (
            <Spinner />
          ) : !courseList?.data?.results?.length ? (
            <NotFound />
          ) : (
            <SimpleGrid columns={{ base: 1, md: 2 }} gap={5} width={'100%'}>
              {courseList?.data?.results.map(
                ({ name, university_name, id, description, slug }) => (
                  <Card
                    key={id}
                    direction={{ base: 'column', sm: 'row' }}
                    overflow="hidden"
                    variant="outline"
                    p={6}
                    border={0}
                    borderRadius={'10px'}
                    background={'lightBlue'}
                  >
                    <CardBody
                      as={Flex}
                      flexDirection={'column'}
                      justifyContent={'center'}
                      gap={2}
                    >
                      <Heading
                        size={{ base: 'md', '2xl': 'lg' }}
                        wordBreak={'break-word'}
                      >
                        {name}
                      </Heading>
                      <Flex gap={3} mt={2} alignItems={'center'}>
                        <AffiliationIcon />
                        {university_name}
                      </Flex>
                      <Text
                        fontWeight={'light'}
                        color={'gray.600'}
                        noOfLines={2}
                        fontSize={{ base: 'sm', '2xl': 'md' }}
                        textAlign={'justify'}
                        wordBreak={'break-word'}
                      >
                        {description}
                      </Text>

                      <LearnMoreButton
                        title="Learn More"
                        buttonProps={{
                          onClick: () =>
                            navigate({
                              pathname: generatePath(
                                ROUTES.INSTITUTION.COURSE,
                                { slug },
                              ),
                            }),
                        }}
                      />
                    </CardBody>
                  </Card>
                ),
              )}
            </SimpleGrid>
          )}
          {!!courseList?.data?.results?.length && (
            <Pagination
              currentPage={page}
              pageCount={courseList?.data?.page_count ?? 1}
              setOnClick={setCurrentPage}
            />
          )}
        </VStack>
      </HStack>
    </AppLayout>
  );
};
