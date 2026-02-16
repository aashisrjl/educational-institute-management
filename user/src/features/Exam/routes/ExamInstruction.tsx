import { Box, Text, VStack } from '@chakra-ui/react';
import { AppLayout } from '@eduPlatform/components/Elements/Layout/AppLayout';
import { useLocation, useParams } from 'react-router-dom';
import { ExamType } from '../constants';
import { InstructionParamsType, InstructionStateType } from '../type';
import { ApplyStatus } from '@eduPlatform/enum';
import { BeginExam } from '@eduPlatform/features/UserProfile';
import { PreviewMathText } from '@eduPlatform/components/PreviewMathText';

export const ExamInstruction = () => {
  const param = useParams<InstructionParamsType>();
  const {
    instructions,
    name,
    status,
    isAttemptable,
    questionSetId,
    admissionTestId,
  } = useLocation().state as InstructionStateType;
  return (
    <AppLayout breadcrumb={['EXAM_INSTRUCTION']}>
      <VStack alignItems={'start'} width={'100%'}>
        <Text fontSize={'xl'} fontWeight={800}>
          Instruction for{' '}
          {param.exam === ExamType.MOCK_EXAM ? 'Mock Test' : 'Live Exam'}
        </Text>
        <VStack
          width={'100%'}
          alignItems={'start'}
          p={6}
          background={'lightBlue'}
          rounded={'md'}
          gap={6}
        >
          <Text fontSize={'lg'} fontWeight={800}>
            {name}
          </Text>
          <PreviewMathText text={instructions} />
          <Box alignSelf={'end'}>
            <BeginExam
              examId={Number(param.id)}
              isDisabled={status === ApplyStatus.Pending || !isAttemptable}
              questionSetID={questionSetId}
              admissionTestId={admissionTestId}
            />
          </Box>
        </VStack>
      </VStack>
    </AppLayout>
  );
};
