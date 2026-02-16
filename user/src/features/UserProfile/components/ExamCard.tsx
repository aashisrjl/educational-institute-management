import { Box, Button, HStack, Text, VStack } from '@chakra-ui/react';
import { ArrowDownPrimary, Clock, DocumentText } from '@eduPlatform/assets/svg';
import {
  GenderData,
  applyExamColor,
  applyExamStatus,
} from '@eduPlatform/constants';
import { ApplyStatus, ExamMode } from '@eduPlatform/enum';
import {
  HTTPCLIENT_ERROR_TYPE,
  NonFieldErrorType,
} from '@eduPlatform/lib/types';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { colors } from '@eduPlatform/theme';
import { ErrorMessage } from '@eduPlatform/utility/error';
import { pathWithTrailingSlash } from '@eduPlatform/utility/generateRoutes';
import {
  combineDateAndTime,
  convertToAmPm,
  getDuration,
  getFormattedTime,
} from '@eduPlatform/utility/getDate';
import { pdf } from '@react-pdf/renderer';
import { format, isAfter, isWithinInterval } from 'date-fns';
import saveAs from 'file-saver';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { ExamModeType } from '../constants';
import { get_admit_card } from '../hooks';
import { useViewProfileQuery } from '../hooks/query/useProfileQuery';
import { AdmitCardUserInfoType, ExamType } from '../type';
import { AdmitCard } from './AdmitCard';
import { CancelApply } from './CancelApply';
import { ExamApply } from './ExamApply';
import { remainingTime } from '@eduPlatform/utility/remainingTime';

export const ExamCard = (examData: ExamType) => {
  const { start_time, end_time, date, ...exam } = examData;
  const duration = getDuration(start_time || '', end_time || '');
  const { data: userData } = useViewProfileQuery();

  const navigate = useNavigate();

  // Checks whether end time is greater than current time
  const isFutureExam = isAfter(
    combineDateAndTime(date, start_time),
    new Date(),
  );

  const isEnded = isAfter(combineDateAndTime(date, end_time), new Date());

  const isAttemptable = isWithinInterval(new Date(), {
    start: combineDateAndTime(date, start_time),
    end: combineDateAndTime(date, end_time),
  });

  const download = async ({
    exam_name,
    type,
  }: {
    exam_name: string;
    type: string;
  }) => {
    try {
      const response = await get_admit_card(exam.id);

      const { gender, exam_time, ...admitcardData } = response?.data
        ?.data as AdmitCardUserInfoType;
      const genderData = GenderData[gender as keyof typeof GenderData];
      const blob = await pdf(
        <AdmitCard
          type={type}
          admit_card_data={{
            gender: genderData ?? '',
            exam_time: convertToAmPm(exam_time),
            ...admitcardData,
          }}
        />,
      ).toBlob();
      saveAs(blob, `saral_shikshya_${exam_name}.pdf`);
    } catch (error) {
      const mesage = ErrorMessage.responseError<NonFieldErrorType>(
        error as HTTPCLIENT_ERROR_TYPE<NonFieldErrorType>,
      );
      toast.error(mesage);
    }
  };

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
        flexWrap={{ base: 'wrap', md: 'unset' }}
      >
        <Text fontWeight={700} whiteSpace={'wrap'} wordBreak={'break-all'}>
          {exam?.name}-{exam?.admission_test_details.name}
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
        fontSize={{ base: 'xs', md: 'sm' }}
      >
        <HStack>
          <DocumentText />
          <Text>{exam?.question_count} Total Questions</Text>
        </HStack>
        <HStack>
          <Clock />
          <Text>{duration} Total Time</Text>
        </HStack>
      </HStack>
      <HStack
        fontSize={'sm'}
        alignItems={'center'}
        gap={4}
        flexWrap={{ base: 'wrap', md: 'unset' }}
      >
        <Text fontSize={{ base: 'xs', sm: 'sm' }}>
          Exam Date: {format(date, 'dd MMM yyyy')} {', '}
          {getFormattedTime(combineDateAndTime(date, start_time))}
        </Text>
        <Text fontSize={{ base: 'xs', sm: 'sm' }}>
          Exam Type: {ExamModeType[exam?.type as keyof typeof ExamModeType]}
        </Text>
      </HStack>
      <HStack gap={5} flexWrap={'wrap'} width={'100%'}>
        <HStack>
          <Text fontSize={{ base: 'xs', sm: 'sm' }}>Admit card Approval</Text>
          <Box
            py={2}
            px={4}
            rounded={'full'}
            background={
              applyExamColor[exam?.status as keyof typeof applyExamColor]
                .background
            }
            color={
              applyExamColor[exam?.status as keyof typeof applyExamColor].color
            }
            fontSize={'13px'}
            fontWeight={500}
          >
            <Text noOfLines={1} wordBreak={'break-word'} whiteSpace={'wrap'}>
              {applyExamStatus[exam?.status as keyof typeof applyExamStatus]}
            </Text>
          </Box>
        </HStack>
        <HStack flexWrap={'wrap'} gap={1} alignItems={'center'}>
          <Text fontWeight={'bold'} fontSize={'sm'}>
            {isFutureExam
              ? 'Applcation Closes in:'
              : 'Application Period Closed'}
          </Text>
          <Text fontSize={'sm'}>
            {isFutureExam &&
              remainingTime({
                startTime: new Date(),
                endTime: combineDateAndTime(date, start_time),
              })}
          </Text>
        </HStack>
      </HStack>

      <HStack
        justifyContent={{ base: 'start', sm: 'end' }}
        width={'100%'}
        flexWrap={{ base: 'wrap', md: 'unset' }}
      >
        {exam?.status === ApplyStatus.Approved && (
          <>
            <Button
              onClick={() =>
                download({ exam_name: exam.name, type: exam.type })
              }
              variant={'primary_light'}
              isDisabled={!isEnded}
            >
              <ArrowDownPrimary />
              <Text display={{ base: 'none', md: 'flex' }}>
                Collect Admit Card
              </Text>
            </Button>
            {exam?.type === ExamMode.Online && (
              <Button
                isDisabled={exam?.has_submitted || !isAttemptable}
                onClick={() =>
                  navigate(
                    pathWithTrailingSlash(
                      ROUTES.PROTECTED.generateFullPath('EXAM_INSTRUCTION'),
                      {
                        id: examData?.id,
                        exam: 'live',
                      },
                    ),
                    {
                      state: {
                        instructions: examData?.instructions,
                        name: examData?.name,
                        isAttemptable,
                        questionSetId: exam?.exam_sets[0].question_set,
                        admissionTestId: exam?.admission_test_details?.id,
                        status: exam?.status,
                      },
                    },
                  )
                }
              >
                Begin Exam
              </Button>
            )}
          </>
        )}
        {(exam?.status === ApplyStatus.Pending ||
          exam?.status === ApplyStatus.Declined) && (
          <CancelApply
            examId={exam?.id}
            user={userData?.user ?? 0}
            examRequestId={exam?.exam_request_id}
            isDisabled={!isFutureExam || exam?.status === ApplyStatus.Declined}
          />
        )}
        {exam?.status === ApplyStatus.Not_Requested && (
          <ExamApply
            examRequestId={exam?.exam_request_id}
            isDisabled={!isFutureExam}
            examId={exam?.id}
            user={userData?.user ?? 0}
          />
        )}
      </HStack>
    </VStack>
  );
};
