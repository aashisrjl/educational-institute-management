import {
  Button,
  HStack,
  Image,
  Text,
  VStack,
  useDisclosure,
} from '@chakra-ui/react';
import { WarningSign } from '@eduPlatform/assets/images';
import { ModalComponent } from '@eduPlatform/components/Elements/Modal';
import { useExamApplyCancel } from '../hooks';
import { ExamApplyProps } from './type';

export const CancelApply = ({ examRequestId, isDisabled }: ExamApplyProps) => {
  const { mutateAsync: examApplyCancel, isPending } = useExamApplyCancel();

  const { onOpen, onClose, isOpen } = useDisclosure();

  const onClickApply = async ({ examRequestId }: { examRequestId: number }) => {
    await examApplyCancel(examRequestId);
    onClose();
  };

  return (
    <ModalComponent
      hasFooter={false}
      hasCrossButton={false}
      onClose={onClose}
      onOpen={onOpen}
      isOpen={isOpen}
      buttonVariant={'light_red'}
      buttonText="Cancel Request"
      displayAlwaysText={true}
      modalProps={{
        size: { base: 'sm', md: '2xl', lg: '3xl' },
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
            Are you sure you want to Cancel Request for the test? If yes click
            the
            <b> Proceed button below</b> .
          </Text>
          <HStack gap={6} justifyContent={'center'} width={'100%'}>
            <Button onClick={onClose} variant={'light_red'} px={6}>
              Cancel
            </Button>
            <Button
              onClick={() =>
                onClickApply({
                  examRequestId,
                })
              }
              isLoading={isPending}
            >
              Proceed
            </Button>
          </HStack>
        </VStack>
      </VStack>
    </ModalComponent>
  );
};
