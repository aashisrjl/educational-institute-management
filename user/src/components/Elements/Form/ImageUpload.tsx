import { Flex, HStack, useDisclosure, VStack } from '@chakra-ui/react';
import { GenerateComponent } from '@eduPlatform/features/InstitutionProfile';
import { readFile } from '@eduPlatform/utility/readFile';
import { useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { FieldValues, useController } from 'react-hook-form';
import { ImageCrop } from '../ImageCrop';
import { FormWrapper } from './FormWrapper';
import { ImageInputProps } from './types';

type FileType = File & { preview: string };

export const ImageUpload = <TFieldValues extends FieldValues>({
  name,
  control,
  hasCropper = true,
  aspectRatio,
  previewComponent,
  remarksComponent,
  uploadComponent,
  componentProps,
  label,
  isDeleteable,
}: ImageInputProps<TFieldValues>) => {
  const [files, setFiles] = useState<FileType>();
  const [imageSrc, setImageSrc] = useState<string>();
  const {
    field,
    fieldState: { error },
  } = useController({ name, control });

  const { onChange, value } = field;
  const { isOpen, onClose, onOpen } = useDisclosure();
  const { getRootProps, getInputProps } = useDropzone({
    accept: { 'image/*': [] },
    onDropAccepted: async (acceptedFiles) => {
      const file = Object.assign(acceptedFiles[0], {
        preview: URL.createObjectURL(acceptedFiles[0]),
      });
      if (hasCropper) {
        const imageDataUrl = (await readFile(file)) as string;
        setFiles(file);
        onOpen();
        setImageSrc(imageDataUrl);
      } else {
        onChange(acceptedFiles[0] ? acceptedFiles[0] : value);
        setFiles(file);
      }
    },
  });

  const deleteImage = () => {
    isDeleteable ? field.onChange('') : field.onChange(undefined);
    setFiles(undefined);
  };

  const previewProps = {
    files: files,
    value: value,
    deleteImage: deleteImage,
  };
  return (
    <FormWrapper name={name} error={error} label={label}>
      <VStack alignItems={'flex-start'} width={'100%'}>
        <HStack
          gap={4}
          flexDirection={{ base: 'column', sm: 'row' }}
          width={'100%'}
          {...componentProps}
        >
          {previewComponent &&
            GenerateComponent(
              previewComponent,
              'previewProps',
              previewProps,
              '',
              true,
            )}
          <VStack alignItems={{ base: 'center', sm: 'start' }} width={'100%'}>
            <Flex {...getRootProps()} width={'100%'}>
              {uploadComponent}
              <input {...getInputProps()} />
            </Flex>
            {remarksComponent}
          </VStack>
        </HStack>
      </VStack>
      {imageSrc && files && (
        <ImageCrop
          imageSrc={imageSrc}
          onChange={onChange}
          file={files}
          setFile={setFiles}
          isOpen={isOpen}
          onClose={onClose}
          onOpen={onOpen}
          aspectRatio={aspectRatio}
        />
      )}
    </FormWrapper>
  );
};
