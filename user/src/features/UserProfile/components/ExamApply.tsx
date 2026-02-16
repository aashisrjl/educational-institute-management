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
import { ExamApproval } from '@eduPlatform/constants';
import { useExamApplyQuery, useExamReapply } from '../hooks';
import { ExamApplyType } from '../type';
import { ExamApplyProps } from './type';

export const ExamApply = ({
  isDisabled,
  examId,
  user,
  examRequestId,
}: ExamApplyProps) => {
  const { mutateAsync: examApply, isPending } = useExamApplyQuery();
  const { mutateAsync: examReApply, isPending: isReapplyPending } =
    useExamReapply();

  const { onOpen, onClose, isOpen } = useDisclosure();

  const onClickApply = async ({ data }: { data: ExamApplyType }) => {
    !examRequestId
      ? await examApply(data)
      : await examReApply({
          exam_request_id: examRequestId,
          ...data,
          is_active: true,
        });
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
      buttonText="Apply"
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
            Are you sure you want to Apply for the test? If yes click the
            <b> Apply button below</b> .
          </Text>
          <HStack gap={6} justifyContent={'center'} width={'100%'}>
            <Button onClick={onClose} variant={'light_red'} px={6}>
              Cancel
            </Button>
            <Button
              onClick={() =>
                onClickApply({
                  data: {
                    exam: examId,
                    user: user,
                    is_approved: ExamApproval.PENDING,
                  },
                })
              }
              isLoading={isPending || isReapplyPending}
            >
              Apply
            </Button>
          </HStack>
        </VStack>
      </VStack>
    </ModalComponent>
  );
};
