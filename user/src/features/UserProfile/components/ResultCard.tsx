import { Box, Button, HStack, Text, VStack } from '@chakra-ui/react';
import { CloseSquare, TickSquare } from '@eduPlatform/assets/svg';
import { colors } from '@eduPlatform/theme';
import { ResultType } from '../type';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { ExamModeType } from '../constants';

export const ResultCard = (result: ResultType) => {
  const navigate = useNavigate();
  const currentDate = new Date();
  const publishDate = new Date(result?.scheduled_result_time);
  return (
    <VStack
      alignItems={'start'}
      width={'100%'}
      flex={'60%'}
      boxShadow={`4px 2px 28px 0px ${colors.cardShadowColor}`}
      borderRadius={'20px'}
      p={6}
      gap={4}
    >
      <HStack
        justifyContent={'space-between'}
        width={'100%'}
        alignItems={'start'}
        flexWrap={{ base: 'wrap', sm: 'unset' }}
      >
        <Text fontWeight={700}>{result.exam_name}</Text>
        <Box
          py={2}
          px={4}
          rounded={'full'}
          background={
            result.marks < result.pass_marks ? 'error.100' : 'success.100'
          }
          color={result.marks < result.pass_marks ? 'error.500' : 'success.500'}
          fontSize={'13px'}
          fontWeight={500}
          display={'flex'}
        >
          <Text display={{ base: 'none', sm: 'flex' }}>Score: </Text>{' '}
          <Text>
            {result.marks}/{result.full_marks}
          </Text>
        </Box>
      </HStack>
      {currentDate > publishDate && (
        <HStack
          color={'secondaryColor'}
          fontWeight={500}
          gap={4}
          fontSize={{ base: 'xs', md: 'sm' }}
          alignItems={'start'}
          flexWrap={{ base: 'wrap', md: 'unset' }}
        >
          <HStack>
            <TickSquare />
            <Text color={'success.500'}>
              Total correct answers : {result.total_right_answers}
            </Text>
          </HStack>
          <HStack>
            <CloseSquare />
            <Text color={'error.500'}>
              Total incorrect answers : {result.total_wrong_answers}
            </Text>
          </HStack>
        </HStack>
      )}
      <HStack fontSize={{ base: 'xs', sm: 'sm' }}>
        <Text>Exam Date: {result.exam_date}</Text>
        <Text fontSize={{ base: 'xs', sm: 'sm' }}>
          Exam Type:{' '}
          {ExamModeType[result?.exam_type as keyof typeof ExamModeType]}
        </Text>
      </HStack>
      <HStack>
        <Text fontSize={{ base: 'xs', sm: 'sm' }}>Result Status:</Text>

        {currentDate > publishDate ? (
          <Box
            py={2}
            px={4}
            rounded={'full'}
            background={'success.100'}
            color={'success.500'}
            fontSize={'13px'}
            fontWeight={500}
          >
            Published
          </Box>
        ) : (
          <Box
            py={2}
            px={4}
            rounded={'full'}
            background={'warning.100'}
            color={'warning.500'}
            fontSize={'13px'}
            fontWeight={500}
          >
            Unpublished
          </Box>
        )}
      </HStack>
      <HStack justifyContent={'end'} width={'100%'}>
        <Button
          isDisabled={!(currentDate > publishDate)}
          onClick={() =>
            navigate(ROUTES.PROTECTED.generateFullPath('RESULT'), {
              state: { result_id: result.id },
            })
          }
        >
          View Details
        </Button>
      </HStack>
    </VStack>
  );
};
