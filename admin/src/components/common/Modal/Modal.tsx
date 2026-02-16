import {
  Button,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
} from "@chakra-ui/react";
import { sikaai_colors } from "@sikaai/theme/color";
import React, { FC } from "react";
interface IModal {
  children?: React.ReactNode;
  title?: string;
  isModalOpen: boolean;
  isFocusTrap?: boolean;
  closeModal: () => void;
  // TODO: modalSize to sm md xl 2xl 3xl
  modalSize?: string;
  height?: string;
  overflowY?: "auto" | "visible";
  isLoading?: boolean;
  resetButttonText?: string;
  submitButtonText?: string;
  submitHandler?: () => void;
  handleSubmit?: () => void;
  footerJustify?: string;
  isDisabled?: boolean;
}
const ModalForm: FC<IModal> = ({
  children,
  isLoading,
  title,
  isModalOpen,
  isFocusTrap,
  closeModal,
  submitHandler,
  resetButttonText,
  submitButtonText,
  handleSubmit,
  modalSize,
  footerJustify = "right",
  isDisabled,
}) => {
  return (
    <>
      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        trapFocus={isFocusTrap}
        size={modalSize ? modalSize : "3xl"}
        // {TODO: make this dynamic}
        isCentered
        scrollBehavior="inside"
      >
        <ModalOverlay />
        <form
          onSubmit={e => {
            e.preventDefault();
            submitHandler?.();
          }}
        >
          <ModalContent>
            {title && (
              <ModalHeader
                bgColor={sikaai_colors.secondary}
                fontSize={"20px"}
                fontWeight={"700"}
                borderRadius={"16px 16px 0 0"}
              >
                {title}
              </ModalHeader>
            )}
            <ModalCloseButton />
            <ModalBody display={"flex"} flexDirection="column" pt={3} gap={4}>
              {children}
            </ModalBody>
            {resetButttonText && submitButtonText && (
              <ModalFooter gap={3} justifyContent={footerJustify}>
                <Button variant="reset" onClick={closeModal}>
                  {resetButttonText}
                </Button>
                <Button
                  isDisabled={isDisabled}
                  variant="primary"
                  type="submit"
                  onClick={handleSubmit}
                  isLoading={isLoading}
                >
                  {submitButtonText}
                </Button>
              </ModalFooter>
            )}
          </ModalContent>
        </form>
      </Modal>
    </>
  );
};
export default ModalForm;
