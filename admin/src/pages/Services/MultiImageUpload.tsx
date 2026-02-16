import React, { useState } from "react";
import { UseFormSetValue } from "react-hook-form";
import { Button, Flex, CloseButton, Image, HStack } from "@chakra-ui/react";
import { convertToBase64 } from "@sikaai/utils/ConvertToBase64";
import { AddIcon } from "@chakra-ui/icons";
import { sikaai_colors } from "@sikaai/theme/color";
import { IAddQuestion } from "@sikaai/service/sikaai-question";
import { imageBaseURL } from "@sikaai/service/service-axois";

type ImageData = {
  data: string | ArrayBuffer | null;
  file?: File;
  image?: string; // For editing existing images
  id?: string;
};

interface Props {
  formName: string;
  initialImages?: Partial<ImageData[]>; // Initial image URLs from backend for editing
  setValue: UseFormSetValue<IAddQuestion>;
}

const MultiImageSelect: React.FC<Props> = ({ setValue, formName }) => {
  const [images, setImages] = useState<Partial<ImageData[]>>([]);

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const base64Images: ImageData[] = [];
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const base64 = await convertToBase64(file);
      base64Images.push({ data: base64, file });
    }
    const fullImages = [...images, ...base64Images];

    setImages(prev => [...prev, ...base64Images]);
    const formDateTransform = fullImages.map(e => e?.data);
    setValue(`${formName}` as any, formDateTransform);
  };

  const removeImage = (index: number) => {
    const updatedImages = [...images];
    updatedImages.splice(index, 1);
    setImages(updatedImages);
  };

  return (
    <HStack spacing={3} mt={2}>
      <input
        type="file"
        multiple
        onChange={handleImageChange}
        accept="image/*"
        style={{ display: "none" }}
        id={`imageInput-${formName}`}
      />

      <Flex flexWrap="wrap">
        {images.map((image, index) => (
          <div
            key={index}
            style={{
              position: "relative",
              marginRight: "10px",
              marginBottom: "10px",
            }}
          >
            <Image
              height="55px"
              width="55px"
              borderRadius={"10px"}
              src={
                image?.data
                  ? (image?.data as string)
                  : `${imageBaseURL}/${image?.image}`
              }
              alt={`${index}`}
              style={{
                maxWidth: "100px",
                maxHeight: "100px",
                marginRight: "10px",
              }}
            />

            <CloseButton
              color={"red"}
              backgroundColor={"black"}
              size={"sm"}
              borderRadius={"20px"}
              alignItems={"center"}
              justifyContent={"center"}
              onClick={() => removeImage(index)}
              style={{ position: "absolute", top: "-10px", right: "-10px" }}
            />
          </div>
        ))}
      </Flex>
      {images.length < 4 && (
        <label
          htmlFor={`imageInput-${formName}`}
          style={{
            marginInlineStart: "0",
          }}
        >
          <Button
            variant={"round"}
            size={"sm"}
            color={sikaai_colors.gray_text}
            backgroundColor={"rgb(30, 133, 199, 0.4)"}
            as={"span"}
            cursor={"pointer"}
          >
            <AddIcon color={sikaai_colors.gray} fontSize={"sm"} />
          </Button>
        </label>
      )}
    </HStack>
  );
};

export default MultiImageSelect;
