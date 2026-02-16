import {
  Box,
  Card,
  CardBody,
  CardFooter,
  HStack,
  SimpleGrid,
  Spinner,
  Text,
  VStack,
} from '@chakra-ui/react';
import { CalendarIcon } from '@eduPlatform/assets/svg';
import { SectionHead } from '@eduPlatform/components/Elements/Heading/SectionHead';
import { AppLayout } from '@eduPlatform/components/Elements/Layout/AppLayout';
import { NotFound } from '@eduPlatform/components/ErrorPage';
import { colors } from '@eduPlatform/theme/colors';
import { format, set } from 'date-fns';
import { useParams } from 'react-router-dom';
import { ApplyScholarship } from '../components/ApplyScholarship';
import { ScholarshipApplyStatus, scholarshipApplyText } from '../constants';
import { useScholarshipList } from '../hooks';
import { InstitutionParamsType } from '../types';

export const InstitutionScholarship = () => {
  const { entity_type, slug } = useParams<InstitutionParamsType>();
  const { data: scholarshipList, isLoading } = useScholarshipList(
    slug ?? '',
    entity_type ?? '',
  );
  const currentDate = new Date();

  return (
    <AppLayout breadcrumb={['SCHOLARSHIP']}>
      <VStack width={'100%'} alignItems={'start'}>
        <Text fontSize={'xl'} fontWeight={800}>
          Scholarship
        </Text>
        {isLoading ? (
          <Spinner alignSelf={'center'} />
        ) : !scholarshipList?.length ? (
          <NotFound message="No scholarship data available" />
        ) : (
          <Box width={'100%'} pt={{ base: 6, lg: 10 }}>
            <SectionHead
              header="SCHOLARSHIP"
              title="Keeping Everyone Updated"
              caption="Discover the Best Colleges, Universities, and Schools for Your Future Success"
            />
            <SimpleGrid columns={[1, 2, null, 3]} gap={5} mt={8}>
              {scholarshipList?.map(
                ({
                  title,
                  description,
                  id,
                  deadline,
                  scholarship_request_status,
                }) => (
                  <Card
                    key={id}
                    backgroundColor={'gray.50'}
                    shadow={'none'}
                    cursor={'pointer'}
                  >
                    <CardBody pt={5}>
                      <Text fontSize={'lg'} fontWeight={'bold'}>
                        {title}
                      </Text>
                      <Text
                        color={'gray.600'}
                        noOfLines={2}
                        fontSize={{ base: 'sm', '2xl': 'md' }}
                      >
                        {description}
                      </Text>
                    </CardBody>
                    <CardFooter pt={0} fontSize={'sm'} gap={2} width={'100%'}>
                      <VStack alignItems={'start'} width={'100%'}>
                        <HStack
                          fontSize={'sm'}
                          color={colors.secondary[500]}
                          fontWeight={500}
                        >
                          <CalendarIcon color={colors.secondary[500]} />
                          <Text>Deadline:</Text>
                          <Text>{format(deadline, 'EEEE, MMMM dd, yyyy')}</Text>
                        </HStack>
                        <Box alignSelf={'end'}>
                          <ApplyScholarship
                            buttonText={
                              scholarship_request_status ===
                              ScholarshipApplyStatus.UNAPPLIED
                                ? 'Apply Now'
                                : scholarshipApplyText[
                                    scholarship_request_status as keyof typeof scholarshipApplyText
                                  ]
                            }
                            scholarshipTitle={title}
                            id={id}
                            isDisabled={
                              scholarship_request_status !==
                                ScholarshipApplyStatus.UNAPPLIED ||
                              currentDate >=
                                set(new Date(deadline), {
                                  hours: 23,
                                  minutes: 59,
                                  seconds: 59,
                                })
                            }
                          />
                        </Box>
                      </VStack>
                    </CardFooter>
                  </Card>
                ),
              )}
            </SimpleGrid>
          </Box>
        )}
      </VStack>
    </AppLayout>
  );
};
