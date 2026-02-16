import { Box, Button, HStack, Text, VStack } from '@chakra-ui/react';
import { Clock, DocumentText } from '@eduPlatform/assets/svg';
import { LandingExamType } from '@eduPlatform/enum';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { colors } from '@eduPlatform/theme';
import {
  combineDateAndTime,
  getDuration,
  getFormattedTime,
} from '@eduPlatform/utility/getDate';
import { format } from 'date-fns';
import { Link } from 'react-router-dom';
import { ExamCardType } from '../../types';

export const ExamCard = ({
  examData,
  type,
}: {
  examData: ExamCardType;
  type?: string;
}) => {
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
        flexWrap={'wrap'}
      >
        <Text fontWeight={700} whiteSpace={'wrap'} wordBreak={'break-all'}>
          {examData?.name}
          {examData?.admission_test_details &&
            '-' + examData?.admission_test_details?.name}
        </Text>
        <Box
          background={'gray.200'}
          px={4}
          py={1}
          rounded={'full'}
          fontWeight={500}
          display={'flex'}
          gap={1}
          fontSize={'sm'}
          flexShrink={0}
        >
          <Text>
            {Number(
              examData?.admission_test_details?.full_marks ??
                examData?.full_marks ??
                0,
            )}{' '}
            marks
          </Text>
        </Box>
      </HStack>
      <HStack
        color={'secondaryColor'}
        fontWeight={500}
        gap={4}
        alignItems={'start'}
        flexWrap={{ base: 'wrap', md: 'unset' }}
        fontSize={{ base: 'xs', md: 'sm' }}
      >
        <HStack>
          <DocumentText />
          <Text>{examData?.question_count} Total Questions</Text>
        </HStack>
        {examData?.start_time && examData?.end_time && (
          <HStack>
            <Clock />
            <Text>
              {getDuration(
                examData?.start_time || '',
                examData?.end_time || '',
              )}{' '}
              Total Time
            </Text>
          </HStack>
        )}
      </HStack>

      <HStack
        fontSize={'sm'}
        alignItems={'center'}
        gap={4}
        flexWrap={{ base: 'wrap', md: 'unset' }}
      >
        {examData?.date && (
          <Text fontSize={{ base: 'xs', sm: 'sm' }}>
            Exam Date: {format(examData?.date, 'dd MMM yyyy')}
            {examData?.start_time &&
              ', ' +
                getFormattedTime(
                  combineDateAndTime(examData?.date, examData?.start_time),
                )}
          </Text>
        )}
        {type === LandingExamType.mock_exam && (
          <Text>Exam Type: Mock Exam</Text>
        )}
      </HStack>
      <Button
        alignSelf={'end'}
        as={Link}
        to={ROUTES.PUBLIC.generateFullPath('LOGIN')}
      >
        {type === LandingExamType.mock_exam
          ? 'Start test'
          : type === LandingExamType.results
            ? 'View Details'
            : 'Apply Now'}
      </Button>
    </VStack>
  );
};
