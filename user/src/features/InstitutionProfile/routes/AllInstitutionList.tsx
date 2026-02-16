import {
  Avatar,
  Box,
  Button,
  Hide,
  HStack,
  Show,
  Spinner,
  Text,
  VStack,
} from '@chakra-ui/react';
import { CalendarIcon, Eye, Location, NoteText } from '@eduPlatform/assets/svg';
import { AffiliationIcon } from '@eduPlatform/assets/svg/AffiliationIcon';
import { AppLayout } from '@eduPlatform/components/Elements/Layout/AppLayout';
import { NotFound } from '@eduPlatform/components/ErrorPage';
import { Institutions } from '@eduPlatform/enum';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { colors } from '@eduPlatform/theme/colors';
import { imagePath } from '@eduPlatform/utility/imagePath';
import { parseQueryString } from '@eduPlatform/utility/parseQueryString';
import { format } from 'date-fns';
import {
  generatePath,
  useLocation,
  useNavigate,
  useParams,
} from 'react-router-dom';
import { InstitutinDetailList } from '../components/InstitutionDetailList';
import { Pagination } from '@eduPlatform/components/Elements/Pagination';
import { ScrollToTop } from '@eduPlatform/components/Elements/ScrollToTop';
import { handleDownload } from '@eduPlatform/utility/downloadFile';
import { useState } from 'react';
import { Rating } from 'react-simple-star-rating';
import { InstitutionCompare } from '../components/InstitutionsCompare';
import { InsitutionSearch } from '../components/SearchInstitution';
import { useViewCountInstitutions } from '../hooks';
import { useSortInstitutionForm } from '../hooks/form/useSearchInstitution';
import { useGetAllInstitutionList } from '../hooks/query/useInstitutionList';
import { DrawerComponents } from '@eduPlatform/components/Elements/Drawer';

export const AllInstitutionList = () => {
  const { entity_type } = useParams();
  const [currentPage, setCurrentPage] = useState(0);
  const { sortFormMethods } = useSortInstitutionForm();
  const type = sortFormMethods.watch('type') ?? entity_type;
  const navigate = useNavigate();
  const search = useLocation().search;
  const searchData = parseQueryString(search ?? '');
  const { data: institutionList, isLoading } = useGetAllInstitutionList({
    entity_type: type,
    searchParams: searchData,
    currentPage: currentPage + 1,
    pageSize: 10,
  });
  const { mutateAsync: updateViewCounts } = useViewCountInstitutions();

  return (
    <AppLayout
      breadcrumb={['INSTITUTION_LIST']}
      childContainerProps={{ gap: 6 }}
    >
      <ScrollToTop state={currentPage} />
      <HStack
        gap={6}
        width={'100%'}
        alignItems={'start'}
        flexWrap={{ base: 'wrap', xl: 'nowrap' }}
      >
        <Text fontSize={'xl'} fontWeight={700}>
          {`Top ${type === Institutions.college ? 'Colleges' : type === Institutions.university ? 'Universities' : 'Schools'} of Nepal`}
        </Text>
      </HStack>
      <HStack
        gap={6}
        width={'100%'}
        alignItems={'start'}
        flexWrap={{ base: 'wrap', xl: 'nowrap' }}
      >
        <Show above="xl">
          <InsitutionSearch
            entityType={type}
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
                    entityType={type}
                    resetPage={() => setCurrentPage(0)}
                  />
                }
              />
            </Hide>
          </Box>
          {isLoading ? (
            <Spinner />
          ) : !institutionList?.institutions?.length ? (
            <NotFound />
          ) : (
            institutionList?.institutions?.map((institutionData) => (
              <VStack
                boxShadow={`1px 3px 22px 0px ${colors.cardShadowColor}`}
                p={4}
                borderRadius={'16px'}
                width={'100%'}
                alignItems={'start'}
                gap={4}
                textStyle={'cardContent'}
                key={institutionData?.id}
              >
                <HStack>
                  <Avatar
                    src={imagePath(
                      institutionData?.institution_detail?.logo ?? '',
                    )}
                    size={'md'}
                    boxShadow={`0px 4px 24px 0px ${colors.cardShadowColor}`}
                  />
                  <Text fontWeight={800} color={'gray.700'}>
                    {institutionData?.name}
                  </Text>
                </HStack>
                <HStack>
                  <HStack
                    justifyContent={'start'}
                    flexWrap={'wrap'}
                    fontSize={{ base: 'sm', '2xl': 'md' }}
                  >
                    {entity_type === Institutions.college && (
                      <HStack>
                        <Location color="#4A5568" />
                        <Text>{institutionData?.address}</Text>
                      </HStack>
                    )}
                    <HStack>
                      <CalendarIcon color="#4A5568" />
                      <Text>
                        Established Date:{' '}
                        {institutionData?.institution_detail?.estd_date &&
                          format(
                            institutionData?.institution_detail?.estd_date,
                            'yyyy',
                          )}
                      </Text>
                    </HStack>
                    <HStack>
                      <Eye color="#4A5568" />
                      <Text>
                        {institutionData?.institution_detail?.view_count} Views
                      </Text>
                    </HStack>
                  </HStack>
                </HStack>
                {!!institutionData?.courses?.length && (
                  <InstitutinDetailList
                    data={[...institutionData.courses.slice(0, 3), 'More...']}
                    icon={<NoteText />}
                    title="Courses"
                  />
                )}
                {!!institutionData?.programs?.length && (
                  <InstitutinDetailList
                    data={institutionData?.programs ?? []}
                    icon={<NoteText />}
                    title="Programs"
                  />
                )}
                <HStack>
                  <AffiliationIcon />
                  <HStack gap={3}>
                    <Text fontWeight={500}>University:</Text>
                    <Text>
                      {institutionData?.universities
                        ?.map(({ name }) => name)
                        ?.join(', ')}
                    </Text>
                  </HStack>
                </HStack>
                <HStack
                  width={'100%'}
                  justifyContent={'space-between'}
                  flexWrap={'wrap'}
                  gap={4}
                >
                  <HStack pl={6} gap={3}>
                    <Rating
                      SVGstyle={{ display: 'inline-block' }}
                      allowFraction
                      initialValue={
                        Math.round(Number(institutionData?.rating) * 100) / 100
                      }
                      size={16}
                      readonly
                    />
                    <Text>{`(${institutionData?.rating})`}</Text>
                  </HStack>
                  <HStack
                    alignSelf={'end'}
                    flexWrap={'wrap'}
                    justifyContent={'center'}
                  >
                    {institutionData?.institution_detail?.brochure && (
                      <Button
                        variant={'outline'}
                        onClick={() =>
                          handleDownload(
                            imagePath(
                              institutionData?.institution_detail?.brochure ??
                                '',
                            ),
                          )
                        }
                      >
                        Download Brochure
                      </Button>
                    )}
                    {entity_type === Institutions.college &&
                      institutionData?.id && (
                        <InstitutionCompare
                          name={institutionData?.name ?? ''}
                          id={institutionData?.id}
                          logo={institutionData?.institution_detail?.logo ?? ''}
                        />
                      )}
                    <Button
                      onClick={async () => {
                        await updateViewCounts({
                          entity_id: institutionData?.slug ?? '',
                          entity_type: type,
                        });
                        navigate(
                          generatePath(
                            entity_type === Institutions.college
                              ? ROUTES.INSTITUTION.COLLEGE_PROFILE
                              : entity_type === Institutions.university
                                ? ROUTES.INSTITUTION.UNIVERSITY_PROFILE
                                : ROUTES.INSTITUTION.SCHOOL_PROFILE,
                            {
                              entity_type,
                              slug: institutionData?.slug,
                            },
                          ),
                        );
                      }}
                    >
                      View Details
                    </Button>
                  </HStack>
                </HStack>
              </VStack>
            ))
          )}
          {!!institutionList?.institutions?.length && (
            <Pagination
              currentPage={currentPage}
              pageCount={institutionList?.pageCount ?? 1}
              setOnClick={setCurrentPage}
            />
          )}
        </VStack>
      </HStack>
    </AppLayout>
  );
};
