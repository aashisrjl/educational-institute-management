import {
  Button,
  ButtonProps,
  HStack,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  ModalProps,
  Text,
} from '@chakra-ui/react';
import { ReactNode } from 'react';

type ModalComponentProps = {
  title?: string;
  children: ReactNode;
  hasFooter: boolean;
  modalProps?: Omit<ModalProps, 'children' | 'isOpen' | 'onClose'>;
  buttonIcon?: ReactNode;
  buttonText?: string;
  hasCrossButton: boolean;
  onSubmit?: () => void;
  onClose: () => void;
  onOpen: () => void;
  isOpen: boolean;
  displayAlwaysText?: boolean;
  buttonVariant?: string;
  isDisabled?: boolean;
  buttonProps?: ButtonProps;
  hideButton?: boolean;
};

export const ModalComponent = ({
  title,
  children,
  modalProps,
  buttonIcon,
  buttonText,
  hasFooter,
  hasCrossButton,
  displayAlwaysText,
  onClose,
  onOpen,
  onSubmit,
  isOpen,
  hideButton,
  buttonVariant,
  isDisabled,
  buttonProps,
}: ModalComponentProps) => {
  return (
    <>
      {!hideButton && (
        <Button
          onClick={onOpen}
          px={{ base: 2, md: 6 }}
          variant={buttonVariant}
          isDisabled={isDisabled}
          {...buttonProps}
        >
          {buttonIcon}
          <Text
            display={{ base: displayAlwaysText ? 'flex' : 'none', md: 'flex' }}
          >
            {buttonText}
          </Text>
        </Button>
      )}
      <Modal
        closeOnOverlayClick={false}
        onClose={onClose}
        isOpen={isOpen}
        isCentered
        {...modalProps}
      >
        <ModalOverlay bg="blackAlpha.300" backdropFilter="blur(3px)" />
        <ModalContent>
          {title && (
            <ModalHeader textAlign={'center'} bg={'secondary.50'}>
              {title}
            </ModalHeader>
          )}
          {hasCrossButton && (
            <ModalCloseButton
              position={'absolute'}
              top={'1'}
              right={'1'}
              backgroundColor={'gray.100'}
              borderRadius={'50'}
              color={'gray.700'}
              size={'sm'}
              fontSize={'10'}
              fontWeight={'bold'}
            />
          )}
          <ModalBody pt={{ base: 6, '2xl': 10 }} px={{ base: 6, md: 10 }}>
            {children}
          </ModalBody>
          {hasFooter && (
            <ModalFooter pt={0}>
              <HStack justifyContent={'end'} width={'100%'}>
                <Button
                  display={'flex'}
                  variant={'light_red'}
                  onClick={onClose}
                >
                  Cancel
                </Button>
                <Button display={'flex'} onClick={onSubmit}>
                  Save Changes
                </Button>
              </HStack>
            </ModalFooter>
          )}
        </ModalContent>
      </Modal>
    </>
  );
};
