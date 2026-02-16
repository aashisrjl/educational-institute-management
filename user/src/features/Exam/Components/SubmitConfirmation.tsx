import { Button, Image, Text, VStack, useDisclosure } from '@chakra-ui/react';
import { WarningSign } from '@eduPlatform/assets/images';
import { ModalComponent } from '@eduPlatform/components/Elements/Modal';
import { ExamResult, ExamResultType } from '@eduPlatform/features/Result';
import { useLocation } from 'react-router-dom';
import { useAnswerSubmit } from '../hooks';
import { ExamState } from './type';

export const SubmitConfirmation = ({
  isMockExam,
  resultData,
  retakeTest,
}: {
  isMockExam?: boolean;
  resultData?: ExamResultType;
  retakeTest?: () => void;
}) => {
  const { onOpen, isOpen, onClose } = useDisclosure();
  const { exam_id } = useLocation().state as ExamState;
  const { mutateAsync: exam_submit, isPending } = useAnswerSubmit();
  const submitExam = async () => {
    await exam_submit({
      exam: Number(exam_id),
    });
    onClose();
  };

  const onRetake = () => {
    retakeTest && retakeTest();
    onClose();
  };

  return (
    <ModalComponent
      onClose={onClose}
      onOpen={onOpen}
      isOpen={isOpen}
      buttonText="Submit"
      modalProps={{
        size: isMockExam
          ? 'unset'
          : { base: 'xs', sm: 'md', md: '2xl', lg: '3xl' },
      }}
      hasFooter={false}
      hasCrossButton={true}
      displayAlwaysText={true}
    >
      {isMockExam && resultData ? (
        <ExamResult result={resultData} retakeTest={onRetake} />
      ) : (
        <VStack gap={10} width={'100%'} px={{ base: 3, md: 14 }} py={10}>
          <Text fontSize={'24px'} fontWeight={800}>
            Are you sure ?
          </Text>
          <Image src={WarningSign} />
          <VStack width={{ md: '456px' }} gap={6}>
            <Text textAlign={'center'}>
              Are you sure you want to submit your answer? If yes click the
              <b> submit button below</b> .
            </Text>
            <Button width={'100%'} onClick={submitExam} isLoading={isPending}>
              Submit
            </Button>
          </VStack>
        </VStack>
      )}
    </ModalComponent>
  );
};
