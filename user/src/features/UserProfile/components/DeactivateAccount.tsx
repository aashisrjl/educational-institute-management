import {
  Button,
  HStack,
  Image,
  Text,
  useDisclosure,
  VStack,
} from '@chakra-ui/react';
import { WarningSign } from '@eduPlatform/assets/images';
import { AvatarDelete } from '@eduPlatform/assets/svg';
import { ModalComponent } from '@eduPlatform/components/Elements/Modal';
import { useDeactivateAccount } from '../hooks';

export const DeactivateAccount = () => {
  const { isOpen, onClose, onOpen } = useDisclosure();
  const { mutateAsync: deactiveAccount, isPending } = useDeactivateAccount();
  const onDeactivate = () => {
    deactiveAccount({ is_active: false });
  };
  return (
    <>
      <Button onClick={onOpen} variant={'error'} leftIcon={<AvatarDelete />}>
        Deactivate Account
      </Button>
      <ModalComponent
        hasFooter={false}
        hasCrossButton={false}
        onClose={onClose}
        onOpen={onOpen}
        isOpen={isOpen}
        buttonVariant={'primary'}
        displayAlwaysText={true}
        modalProps={{
          size: { base: 'sm', md: '2xl', lg: '3xl' },
        }}
        buttonProps={{ display: 'none' }}
      >
        <VStack gap={10} width={'100%'} px={{ base: 5, md: 14 }} py={10}>
          <Text fontSize={'24px'} fontWeight={800}>
            Are you sure?
          </Text>
          <Image src={WarningSign} />
          <VStack width={{ md: '456px' }} gap={6}>
            <Text textAlign={'center'}>
              Are you sure you want to deactivate your account? If yes click the
              <b> Deactivate button below</b> .
            </Text>
            <HStack gap={6} justifyContent={'center'} width={'100%'}>
              <Button onClick={onClose} variant={'light_red'} px={6}>
                Cancel
              </Button>
              <Button onClick={onDeactivate} isLoading={isPending}>
                Deactivate
              </Button>
            </HStack>
          </VStack>
        </VStack>
      </ModalComponent>
    </>
  );
};
