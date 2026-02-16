import {
  Button,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerHeader,
  DrawerOverlay,
  useDisclosure,
} from '@chakra-ui/react';
import { ReactNode } from 'react';
type DrawerProps = { children: ReactNode; buttonText: string };

export const DrawerComponents = ({ children, buttonText }: DrawerProps) => {
  const { isOpen, onClose, onOpen } = useDisclosure();
  return (
    <>
      <Button onClick={onOpen}>{buttonText}</Button>
      <Drawer
        isOpen={isOpen}
        placement="right"
        onClose={onClose}
        size={{ base: 'xs', md: 'sm' }}
      >
        <DrawerOverlay />
        <DrawerContent position={'relative'}>
          <DrawerHeader />
          <DrawerCloseButton onClick={onClose} />
          <DrawerBody overflowY={'auto'}>{children}</DrawerBody>
        </DrawerContent>
      </Drawer>
    </>
  );
};
