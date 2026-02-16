import {
  Box,
  Button,
  CloseButton,
  HStack,
  Spinner,
  Text,
  VStack,
} from '@chakra-ui/react';
import { DocumentText, Search } from '@eduPlatform/assets/svg';
import { colors } from '@eduPlatform/theme';
import { useMockExamList } from '../hooks';
import { DashboardSearchType, MockExamType } from '../type';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { useLocation, useNavigate } from 'react-router-dom';
import { NotFound } from '@eduPlatform/components/ErrorPage';
import FormControl from '@eduPlatform/components/Elements/Form/FormControl';
import { useAddSearchParams } from '@eduPlatform/hooks/useAddSearchParams';
import { useDashboardSearchForm } from '../hooks/form/useDashboardSearchForm';
import { useDebounce } from 'react-use';
import { useState } from 'react';
import { parseQueryString } from '@eduPlatform/utility/parseQueryString';

export const MockExamList = () => {
  const { searchFormMethods } = useDashboardSearchForm();
  const search = useLocation().search;
  const { name } = parseQueryString(search) ?? ('' as DashboardSearchType);
  const { addSearchParams, deleteSearchParams } = useAddSearchParams();
  const { data: mockExamList, isLoading } = useMockExamList(name);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [,] = useDebounce(
    () => {
      if (searchFormMethods.watch('name')) {
        addSearchParams({
          name: searchFormMethods.watch('name'),
        });
      } else {
        searchFormMethods.reset({
          name: '',
        });
        deleteSearchParams('name');
      }
      setLoading(false);
    },
    500,
    [searchFormMethods.watch('name')],
  );
  return (
    <VStack gap={6} width={'100%'}>
      <VStack
        width={'100%'}
        as={'form'}
        onChange={() => setLoading(true)}
        position={'relative'}
      >
        <FormControl
          inputControl="input"
          control={searchFormMethods.control}
          name="name"
          hasBorder
          borderColor={'gray.300'}
          leftElement={<Search />}
          placeholder="Search ..."
          rightElement={
            !!name && (
              <CloseButton
                position={'absolute'}
                zIndex={10}
                right={0}
                height={'100%'}
                onClick={() => {
                  searchFormMethods.reset({
                    name: '',
                  });
                  deleteSearchParams('name');
                }}
              />
            )
          }
        />
      </VStack>
      {isLoading || loading ? (
        <Spinner />
      ) : !mockExamList?.length ? (
        <NotFound />
      ) : (
        mockExamList?.map((exam: MockExamType, index: number) => (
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
                <Text display={{ base: 'none', sm: 'flex' }}>Total marks:</Text>
                <Text>{Number(exam?.admission_test_details.full_marks)}</Text>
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
        ))
      )}
    </VStack>
  );
};
