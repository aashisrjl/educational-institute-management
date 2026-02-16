import {
  Button,
  Flex,
  HStack,
  SimpleGrid,
  Spinner,
  Text,
  VStack,
  useDisclosure,
} from '@chakra-ui/react';
import { LearnMoreButton } from '@eduPlatform/components/Elements/Button/More';
import FormControl from '@eduPlatform/components/Elements/Form/FormControl';
import { selectOptionType } from '@eduPlatform/components/Elements/Form/types';
import { ModalComponent } from '@eduPlatform/components/Elements/Modal';
import { NotFound } from '@eduPlatform/components/ErrorPage';
import { useForm } from 'react-hook-form';
import {
  useAllCourseList,
  useCourseCompare,
} from '../hooks/query/useCourseCompare';
import { ComparisionBadge } from './ComparisionBadge';
import { ComparsionTable } from './ComparisionTable';
import { IAPIResponse } from '@eduPlatform/types';
import { CourseListType } from '../types';

type CollegeForm = {
  course: number;
};

export const CourseCompare = ({ name, id }: { name: string; id: number }) => {
  const { onOpen, onClose, isOpen } = useDisclosure();
  const compareCourseMethods = useForm<CollegeForm>();
  const { data: courseData } = useAllCourseList<IAPIResponse<CourseListType[]>>(
    { isDisabled: !isOpen },
  );
  const courseList =
    courseData?.data?.map(({ id, name }) => {
      return { value: id, label: name };
    }) ?? ([] as selectOptionType[]);
  const courseTwo = compareCourseMethods.watch('course');
  const { data: courseCompare, isLoading } = useCourseCompare(
    id,
    courseTwo ?? 0,
    !!courseTwo,
  );

  const compareComplete = () => {
    compareCourseMethods.reset({});
    onClose();
  };

  return (
    <>
      <LearnMoreButton
        path="/"
        title="Course Compare"
        color="white"
        width={40}
        buttonProps={{
          onClick: onOpen,
          fontWeight: 500,
        }}
      />
      <ModalComponent
        buttonProps={{
          display: 'none',
        }}
        buttonText="Compare"
        displayAlwaysText={true}
        modalProps={{ size: { base: 'xs', sm: 'md', md: 'xl', lg: '3xl' } }}
        onClose={onClose}
        onOpen={onOpen}
        isOpen={isOpen}
        hasCrossButton={false}
        hasFooter={false}
      >
        <VStack gap={4} width={'100%'} py={10}>
          <Text
            textAlign={'center'}
            fontSize={{ base: 'xl', lg: '24px' }}
            fontWeight={800}
          >
            Course Comparision
          </Text>
          <VStack width={'100%'} gap={4}>
            <HStack
              width={'100%'}
              gap={0}
              background={'gray.100'}
              rounded={'md'}
              flexDirection={{ base: 'column', md: 'row' }}
              alignItems={{ base: 'start', md: 'center' }}
            >
              <HStack flex={'50%'} width={'100%'} height={'100%'} px={2} py={2}>
                <FormControl
                  name="course"
                  inputControl={'single_select'}
                  control={compareCourseMethods.control}
                  placeholder={'Search course'}
                  selectOption={courseList as selectOptionType[]}
                  isSearchable
                />
              </HStack>
              <Text
                fontWeight={500}
                flex={'50%'}
                px={{ base: 2, md: 5 }}
                py={3}
                overflowX={'hidden'}
              >
                {name}
              </Text>
            </HStack>
            {isLoading ? (
              <Spinner />
            ) : courseCompare ? (
              <>
                <VStack width={'100%'} alignItems={'start'}>
                  <Text fontWeight={500}>Course Level</Text>
                  <HStack
                    width={'100%'}
                    gap={0}
                    background={'gray.50'}
                    rounded={'md'}
                    flexDirection={{ base: 'column', md: 'row' }}
                    alignItems={{ base: 'start', md: 'center' }}
                  >
                    {courseCompare?.map(({ course }) => (
                      <Text
                        fontWeight={500}
                        px={4}
                        py={2}
                        flex={'50%'}
                        key={course.id}
                      >
                        {course.course_level ?? '--'}
                      </Text>
                    ))}
                  </HStack>
                </VStack>
                <VStack width={'100%'} alignItems={'start'}>
                  <Text fontWeight={500}>Duration</Text>
                  <SimpleGrid
                    columns={2}
                    width={'100%'}
                    gap={0}
                    background={'gray.50'}
                    rounded={'md'}
                    flexDirection={{ base: 'column', md: 'row' }}
                    alignItems={{ base: 'start', md: 'center' }}
                  >
                    {courseCompare?.map(({ course }) => (
                      <ComparisionBadge
                        badgeText={[course.duration]}
                        key={course?.id}
                      />
                    ))}
                  </SimpleGrid>
                </VStack>
                <VStack width={'100%'} alignItems={'start'}>
                  <Text fontWeight={500}>Job Prospects</Text>
                  <SimpleGrid
                    columns={2}
                    width={'100%'}
                    gap={0}
                    background={'gray.50'}
                    rounded={'md'}
                    flexDirection={{ base: 'column', md: 'row' }}
                    alignItems={{ base: 'start', md: 'center' }}
                  >
                    {courseCompare?.map(({ job_prospectuses }, index) => (
                      <ComparisionBadge
                        badgeText={job_prospectuses?.map(
                          ({ job_name }) => job_name,
                        )}
                        key={index}
                      />
                    ))}
                  </SimpleGrid>
                </VStack>
                <VStack width={'100%'} alignItems={'start'}>
                  <Text fontWeight={500}>Fee Comparison</Text>
                  <Flex
                    width={'100%'}
                    flexDirection={{ base: 'column', md: 'row' }}
                  >
                    {courseCompare?.map(({ colleges }, index) => (
                      <ComparsionTable
                        key={index}
                        comparisionData={colleges}
                        isCollege={false}
                      />
                    ))}
                  </Flex>
                </VStack>{' '}
              </>
            ) : (
              <NotFound message="Select course to compare" />
            )}

            <Button px={6} onClick={compareComplete} alignSelf={'end'}>
              Done
            </Button>
          </VStack>
        </VStack>
      </ModalComponent>
    </>
  );
};
