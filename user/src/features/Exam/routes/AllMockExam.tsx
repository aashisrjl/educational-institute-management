import {
  Box,
  Button,
  HStack,
  IconButton,
  SimpleGrid,
  Spinner,
  Text,
  VStack,
} from '@chakra-ui/react';
import { CharmCross, DocumentText } from '@eduPlatform/assets/svg';
import { colors } from '@eduPlatform/theme';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { NotFound } from '@eduPlatform/components/ErrorPage';
import {
  MockExamType,
  useMockExamList,
} from '@eduPlatform/features/UserProfile';
import { AppLayout } from '@eduPlatform/components/Elements/Layout/AppLayout';
import { ExamSearch } from '../Components/ExamSearch';
import FormControl from '@eduPlatform/components/Elements/Form/FormControl';
import {
  CourseListType,
  useAllCourseList,
} from '@eduPlatform/features/InstitutionProfile';
import { IAPIResponse } from '@eduPlatform/types';
import { useEffect, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { formatSelectOption } from '@eduPlatform/utility/formatSelectOption';
import { selectOptionType } from '@eduPlatform/components/Elements/Form/types';
import { useAddSearchParams } from '@eduPlatform/hooks/useAddSearchParams';

export const AllMockExam = () => {
  const [searchParams] = useSearchParams();
  const name = searchParams.get('name') ?? '';
  const course = searchParams.get('course') ?? '';
  const { data: mockExamList, isLoading } = useMockExamList(name, course);
  const navigate = useNavigate();
  const { data } = useAllCourseList<IAPIResponse<CourseListType[]>>({});
  const { control, setValue, watch, reset } = useForm<{ course: string }>({
    defaultValues: { course: '' },
  });

  const { addSearchParams, deleteSearchParams } = useAddSearchParams();

  const courseList = useMemo(() => {
    const courses = data?.data ?? [];
    return formatSelectOption(courses, 'slug', 'name') ?? [];
  }, [data]);

  const clearData = () => {
    reset({ course: '' });
    deleteSearchParams('course');
  };

  useEffect(() => {
    reset({ course: course ?? '' });
  }, []);

  return (
    <AppLayout breadcrumb={['MOCK_EXAM_LIST']} childContainerProps={{ gap: 4 }}>
      <HStack width={'100%'} justifyContent={'space-between'}>
        <Text fontSize={'xl'} fontWeight={700}>
          Mock Exams
        </Text>
        <HStack width={'30%'}>
          <FormControl
            control={control}
            name={'course'}
            inputControl="single_select"
            selectOption={courseList as selectOptionType[]}
            isSearchable
            onChange={(newValue: unknown) => {
              const optionValue = newValue as selectOptionType;
              setValue('course', optionValue.value);
              addSearchParams({ course: optionValue.value });
            }}
          />
          {!!watch('course') && (
            <IconButton
              aria-label="delete-search-data"
              variant={'primary_light'}
              icon={<CharmCross />}
              onClick={clearData}
            />
          )}
        </HStack>
      </HStack>
      <HStack
        gap={6}
        alignItems={'start'}
        flexDirection={{ base: 'column', xl: 'row' }}
        width={'100%'}
      >
        <ExamSearch type="mock exam" />
        <VStack gap={6} width={'100%'}>
          {isLoading ? (
            <Spinner />
          ) : !mockExamList?.length ? (
            <NotFound />
          ) : (
            <SimpleGrid
              columns={{ lg: 2 }}
              columnGap={4}
              rowGap={4}
              width={'100%'}
            >
              {mockExamList?.map((exam: MockExamType, index: number) => (
                <VStack
                  alignItems={'start'}
                  width={'100%'}
                  flex={'60%'}
                  boxShadow={`4px 2px 28px 0px ${colors.cardShadowColor}`}
                  borderRadius={'20px'}
                  p={6}
                  key={index}
                  gap={4}
                >
                  <HStack
                    justifyContent={'space-between'}
                    width={'100%'}
                    alignItems={'start'}
                    flexWrap={{ base: 'wrap', md: 'unset' }}
                  >
                    <Text
                      fontWeight={700}
                      whiteSpace={'wrap'}
                      wordBreak={'break-all'}
                    >
                      {exam?.name}
                    </Text>
                    <Box
                      background={'gray.200'}
                      px={6}
                      py={1}
                      rounded={'full'}
                      fontWeight={500}
                      display={'flex'}
                      gap={1}
                      fontSize={'sm'}
                      flexShrink={0}
                    >
                      <Text display={{ base: 'none', sm: 'flex' }}>
                        Total marks:
                      </Text>
                      <Text>
                        {Number(exam?.admission_test_details.full_marks)}
                      </Text>
                    </Box>
                  </HStack>
                  <HStack
                    color={'secondaryColor'}
                    fontWeight={500}
                    gap={4}
                    alignItems={'start'}
                    flexWrap={{ base: 'wrap', md: 'unset' }}
                    fontSize={'sm'}
                  >
                    <HStack>
                      <DocumentText />
                      <Text>{exam?.question_count} Total Questions</Text>
                    </HStack>
                  </HStack>
                  <VStack alignItems={'start'}>
                    <Text fontSize={'sm'}>
                      <b>Admission Test: </b>
                      {exam?.admission_test_details?.name}
                    </Text>
                    <Text fontSize={'sm'}>
                      <b>Course: </b>
                      {exam?.admission_test_details?.course_name.join(', ')}
                    </Text>
                  </VStack>
                  <Button
                    alignSelf={'end'}
                    variant={'outline'}
                    onClick={() => {
                      navigate(ROUTES.PROTECTED.generateFullPath('MOCK_EXAM'), {
                        state: {
                          question_set_id: exam.mock_test_set[0].question_set,
                          exam_id: exam.id,
                          admission_test: exam.admission_test_details.id,
                          full_marks: exam.admission_test_details.full_marks,
                          exam_name: exam.name,
                          total_question: exam.question_count,
                          pass_marks: exam?.admission_test_details?.pass_marks,
                        },
                      });
                    }}
                  >
                    Start Test
                  </Button>
                </VStack>
              ))}
            </SimpleGrid>
          )}
        </VStack>
      </HStack>
    </AppLayout>
  );
};
