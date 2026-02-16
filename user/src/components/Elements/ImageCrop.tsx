import {
  Box,
  Button,
  HStack,
  Slider,
  SliderFilledTrack,
  SliderThumb,
  SliderTrack,
  Text,
} from '@chakra-ui/react';
import { getCroppedImg } from '@eduPlatform/utility/canvasUtils';
import { useState } from 'react';
import Cropper, { Area } from 'react-easy-crop';
import toast from 'react-hot-toast';
import { ModalComponent } from './Modal';

type PixelCropType = {
  x: number;
  y: number;
  width: number;
  height: number;
};

type FileType = File & { preview: string };

export const ImageCrop = ({
  imageSrc,
  onChange,
  file,
  setFile,
  isOpen,
  onOpen,
  onClose,
  aspectRatio = 4,
}: {
  imageSrc: string;
  onChange: (...event: unknown[]) => void;
  file: FileType;
  setFile: React.Dispatch<React.SetStateAction<FileType | undefined>>;
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  aspectRatio?: number;
}) => {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<PixelCropType>();

  const onCropComplete = (_: Area, croppedAreaPixels: PixelCropType) => {
    setCroppedAreaPixels(croppedAreaPixels);
  };

  const showCroppedImage = async () => {
    try {
      if (croppedAreaPixels) {
        const croppedImage = await getCroppedImg(imageSrc, croppedAreaPixels);
        if (croppedImage) {
          const response = await fetch(croppedImage);
          const blob = await response.blob();

          const croppedFile = new File([blob], `img-${Date.now()}.jpg`, {
            type: 'image/jpeg',
          });
          const croppedData = Object.assign(croppedFile, {
            path: croppedFile.name,
            preview: croppedImage,
          });
          onChange(croppedFile);
          setFile(croppedData);
        }
      }
    } catch (e: unknown) {
      toast.error('Error encountered');
    }
  };

  const cropImage = async () => {
    await showCroppedImage();
    onClose();
  };

  return (
    <>
      <ModalComponent
        isOpen={!!file && isOpen}
        onClose={() => {
          setFile(undefined);
          onClose();
        }}
        onOpen={onOpen}
        modalProps={{ size: '5xl' }}
        hasFooter={false}
        hasCrossButton
        buttonProps={{ display: 'none' }}
      >
        <Box>
          <Box position="relative" width="100%" height="400px">
            <Cropper
              image={imageSrc}
              crop={crop}
              zoom={zoom}
              aspect={aspectRatio}
              onCropChange={setCrop}
              onCropComplete={onCropComplete}
              onZoomChange={setZoom}
            />
          </Box>
          <HStack justify="center" mt={4} gap={10} alignItems={'center'}>
            <HStack gap={4} flex={'70%'}>
              <Text fontSize={'sm'}>Zoom</Text>
              <Slider
                aria-label="Zoom"
                value={zoom}
                min={1}
                max={3}
                step={0.1}
                onChange={(value) => setZoom(value)}
              >
                <SliderTrack>
                  <SliderFilledTrack />
                </SliderTrack>
                <SliderThumb bg={'secondaryColor'} />
              </Slider>
            </HStack>
            <Button onClick={cropImage} size={'sm'}>
              Update
            </Button>
          </HStack>
        </Box>
      </ModalComponent>
    </>
  );
};
