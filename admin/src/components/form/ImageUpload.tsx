import {
  FormControl,
  FormErrorMessage,
  FormHelperText,
  FormLabel,
} from "@chakra-ui/react";
import { sikaai_colors } from "@sikaai/theme/color";
import { Dispatch, SetStateAction } from "react";
import { Accept, DropzoneProps } from "react-dropzone";
import { Control, FieldValues, useController } from "react-hook-form";
import DropzoneComponent from "./DropzoneComponent";
import { getImageURL } from "@sikaai/utils/string";
import { Size } from "react-easy-crop";

const ImageUpload = ({
  label,
  helperText,
  name,
  isDisabled,
  labelDisabled,
  isRequired,
  required,
  imagePreview,
  accept,
  setImage,
  formControl,
  hasCropper,
  aspectRatio,
  cropProperties,
  isFile,
}: ReactDropZoneProps) => {
  const {
    field,
    fieldState: { error },
  } = useController({ name, control: formControl });

  const { onChange, value } = field;
  return (
    <FormControl
      isInvalid={!!error}
      isRequired={isRequired}
      isDisabled={isDisabled}
    >
      {label && (
        <FormLabel htmlFor={name} fontWeight={600} fontSize={"18px"}>
          {label}
          {required && (
            <span style={{ color: sikaai_colors.black }}>&nbsp;*</span>
          )}
        </FormLabel>
      )}
      {labelDisabled && (
        <FormLabel
          htmlFor={name}
          fontWeight={400}
          fontSize={"16px"}
          opacity={"1 !important"}
        >
          {labelDisabled}
        </FormLabel>
      )}
      <DropzoneComponent
        value={value}
        isDisabled={isDisabled}
        hasCropper={hasCropper}
        onChange={onChange}
        setAcceptedFiles={setImage}
        aspectRatio={aspectRatio}
        cropProperties={cropProperties}
        helperText={helperText}
        imagePreview={
          typeof imagePreview === "string"
            ? getImageURL(imagePreview)
            : undefined
        }
        multiple={false}
        accept={accept}
        error={error}
        isFile={isFile}
      />

      {helperText && <FormHelperText>{helperText}</FormHelperText>}
      {error && <FormErrorMessage>{error?.message}</FormErrorMessage>}
    </FormControl>
  );
};
export interface ReactDropZoneProps<
  TFieldValues extends FieldValues = FieldValues
> extends DropzoneProps {
  label?: string;
  helperText?: string;
  name: string;
  isRequired?: boolean;
  isDisabled?: boolean;
  startIcon?: React.ReactNode;
  endIcons?: React.ReactNode;
  onIconClick?: () => void;
  required?: boolean;
  labelDisabled?: string;
  setImage: Dispatch<SetStateAction<Blob[]>>;
  imagePreview: string;
  accept: Accept;
  formControl?: Control<TFieldValues>;
  hasCropper?: boolean;
  aspectRatio?: number;
  cropProperties?: Size;
  isFile?: boolean;
}
export default ImageUpload;
