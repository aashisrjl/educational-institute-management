import { Image, Text, VStack } from '@chakra-ui/react';
import { WarningSign } from '@eduPlatform/assets/images';
import { ModalComponent } from '@eduPlatform/components/Elements/Modal';

export const ForumConfirmation = ({
  onClose,
  onOpen,
  isOpen,
  submitButton,
}: {
  onClose: () => void;
  onOpen: () => void;
  isOpen: boolean;
  submitButton?: React.ReactNode;
}) => {
  return (
    <ModalComponent
      onClose={onClose}
      onOpen={onOpen}
      isOpen={isOpen}
      hasFooter={false}
      hasCrossButton={true}
      buttonProps={{ display: 'none' }}
    >
      <VStack gap={4} width={'100%'} px={3} py={4}>
        <Text fontSize={'24px'} fontWeight={800}>
          Are you sure ?
        </Text>
        <Image src={WarningSign} w={28} />
        <VStack gap={6}>
          <Text textAlign={'center'} fontSize={'sm'}>
            Are you sure you want to post?
          </Text>
          {submitButton}
        </VStack>
      </VStack>
    </ModalComponent>
  );
};
