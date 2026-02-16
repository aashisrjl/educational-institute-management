import { Button, HStack, Image, Text, VStack } from '@chakra-ui/react';
import { WarningSign } from '@eduPlatform/assets/images';
import { LogoutIcon } from '@eduPlatform/assets/svg';
import { useLogoutQuery } from '@eduPlatform/features/Auth';
import { ModalComponent } from '../Modal';

export const LogoutButton = ({
  onClose,
  onOpen,
  isOpen,
}: {
  onOpen: () => void;
  onClose: () => void;
  isOpen: boolean;
}) => {
  const { logout } = useLogoutQuery();
  const onClickLogout = async () => {
    await logout();
    onClose();
  };
  return (
    <>
      <HStack display={'flex'} p={0} gap={3} cursor={'pointer'}>
        <LogoutIcon width={'24px'} />
        <Text>Logout</Text>
      </HStack>
      <ModalComponent
        onOpen={onOpen}
        onClose={onClose}
        isOpen={isOpen}
        modalProps={{ size: { base: 'xs', sm: 'md', md: 'lg' } }}
        hasCrossButton={false}
        hasFooter={false}
        displayAlwaysText={true}
        buttonProps={{ display: 'none' }}
        hideButton={true}
      >
        <VStack gap={4} width={'100%'} px={{ base: 3, md: 10 }} py={10}>
          <Text fontSize={'20px'} fontWeight={800}>
            Are you sure you want to logout?
          </Text>

          <Image src={WarningSign} height={36} />
          <HStack gap={4}>
            <Button variant={'light_red'} px={8} onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={onClickLogout}>Logout</Button>
          </HStack>
        </VStack>
      </ModalComponent>
    </>
  );
};
