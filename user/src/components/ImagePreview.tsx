import { ModalComponent } from '@eduPlatform/components/Elements/Modal';
import { imagePath } from '@eduPlatform/utility/imagePath';
import { Image } from '@chakra-ui/react';

type ImagePreviewProps = {
  title: string;
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  image?: string;
  fileImage?: string;
  height: number | string | Record<string, string | number>;
};

export const ImagePreview = ({
  title,
  image,
  onClose,
  onOpen,
  isOpen,
  height,
  fileImage,
}: ImagePreviewProps) => {
  return (
    <ModalComponent
      onClose={onClose}
      onOpen={onOpen}
      isOpen={isOpen}
      hasFooter={false}
      hasCrossButton={true}
      buttonProps={{ display: 'none' }}
      modalProps={{ size: '3xl' }}
      title={title}
    >
      <Image
        src={image ? imagePath(image ?? '') : fileImage}
        width={'100%'}
        height={height}
        pb={6}
      />
    </ModalComponent>
  );
};
