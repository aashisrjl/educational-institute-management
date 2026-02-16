import {
  VStack,
  useDisclosure,
  Text,
  Button,
  HStack,
  Image,
} from '@chakra-ui/react';
import { ModalComponent } from '@eduPlatform/components/Elements/Modal';
import { useAttemptExamQuery } from '../hooks';
import { BeginExamProps } from './type';
import { WarningSign } from '@eduPlatform/assets/images';
import { AttemptExamType } from '../type';

export const BeginExam = ({
  isDisabled,
  examId,
  questionSetID,
  admissionTestId,
}: BeginExamProps) => {
  const { mutateAsync: attempExam, isPending } = useAttemptExamQuery(
    examId,
    questionSetID,
    admissionTestId,
  );

  const { onOpen, onClose, isOpen } = useDisclosure();

  const examAttempt = async (data: AttemptExamType) => {
    await attempExam(data);
    onClose();
  };

  return (
    <ModalComponent
      hasFooter={false}
      hasCrossButton={false}
      onClose={onClose}
      onOpen={onOpen}
      isOpen={isOpen}
      buttonVariant={'primary'}
      buttonText="Begin Test"
      displayAlwaysText={true}
      modalProps={{
        size: { base: 'xs', sm: 'sm', md: '2xl', lg: '3xl' },
      }}
      isDisabled={isDisabled}
    >
      <VStack gap={10} width={'100%'} px={{ base: 5, md: 14 }} py={10}>
        <Text fontSize={'24px'} fontWeight={800}>
          Are you sure ?
        </Text>
        <Image src={WarningSign} />
        <VStack width={{ md: '456px' }} gap={6}>
          <Text textAlign={'center'}>
            Are you sure you want to begin test? If yes click the
            <b> Begin button below</b> .
          </Text>
          <HStack gap={6} justifyContent={'center'} width={'100%'}>
            <Button
              onClick={onClose}
              variant={'light_red'}
              px={6}
              width={'100%'}
            >
              Cancel
            </Button>
            <Button
              onClick={() => examAttempt({ exam: examId })}
              width={'100%'}
              isLoading={isPending}
            >
              Begin
            </Button>
          </HStack>
        </VStack>
      </VStack>
    </ModalComponent>
  );
};
