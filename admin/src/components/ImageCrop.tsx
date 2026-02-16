import {
  Box,
  Button,
  HStack,
  Slider,
  SliderFilledTrack,
  SliderThumb,
  SliderTrack,
  Text,
} from "@chakra-ui/react";
import { useState } from "react";
import Cropper, { Area, Size } from "react-easy-crop";
import toast from "react-hot-toast";
import ModalForm from "./common/Modal/Modal";
import { getCroppedImg } from "@sikaai/utils/canvasUtils";

interface IPreview {
  link: string;
  fileType?: string;
  fileName?: string;
}

type PixelCropType = {
  x: number;
  y: number;
  width: number;
  height: number;
};

type ImageCropProps = {
  imageSrc: string;
  onChange: (...event: unknown[]) => void;
  file: File;
  setFile: React.Dispatch<React.SetStateAction<Blob[]>>;
  isOpen: boolean;
  onClose: () => void;
  aspectRatio?: number;
  setPreview: React.Dispatch<React.SetStateAction<IPreview[]>>;
  cropProperties?: Size;
};

export const ImageCrop = ({
  imageSrc,
  onChange,
  file,
  setFile,
  isOpen,
  onClose,
  aspectRatio = 4,
  setPreview,
  cropProperties,
}: ImageCropProps) => {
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
            type: "image/jpeg",
          });

          const filePreview = {
            link: URL.createObjectURL(croppedFile),
            fileType: "image/jpeg",
            fileName: croppedFile.name,
          };
          setPreview([filePreview]);
          onChange(croppedFile);
          setFile([croppedFile]);
        }
      }
    } catch (error) {
      toast.error("Error encountered");
    }
  };

  const cropImage = async () => {
    await showCroppedImage();
    onClose();
  };

  return (
    <>
      <ModalForm
        isModalOpen={!!file && isOpen}
        title={"Crop Image"}
        closeModal={() => {
          onClose();
          setPreview([]);
          onChange();
        }}
        resetButttonText={"Cancel"}
        overflowY="visible"
        height="unset"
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
              cropSize={cropProperties}
            />
          </Box>
          <HStack justify="center" mt={2} gap={10} alignItems={"center"}>
            <HStack gap={4} flex={"70%"}>
              <Text fontSize={"sm"}>Zoom</Text>
              <Slider
                aria-label="Zoom"
                value={zoom}
                min={1}
                max={3}
                step={0.1}
                onChange={value => setZoom(value)}
              >
                <SliderTrack>
                  <SliderFilledTrack />
                </SliderTrack>
                <SliderThumb bg={"blue.500"} />
              </Slider>
            </HStack>
            <Button onClick={cropImage} size={"sm"}>
              Update
            </Button>
          </HStack>
        </Box>
      </ModalForm>
    </>
  );
};
