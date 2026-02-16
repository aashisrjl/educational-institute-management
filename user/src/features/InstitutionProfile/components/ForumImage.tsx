import {
  Box,
  HStack,
  IconButton,
  Text,
  useDisclosure,
  VStack,
} from '@chakra-ui/react';
import { AvatarDelete, CharmCross, Upload } from '@eduPlatform/assets/svg';
import { ImagePreview } from '@eduPlatform/components/ImagePreview';

export const PreviewImage = ({
  previewProps,
}: {
  previewProps: {
    files: (File & { preview: string }) | undefined;
    value: string;
    deleteImage: () => void;
  };
}) => {
  const {
    isOpen: isPreviewOpen,
    onClose: onPreviewClose,
    onOpen: onPreviewOpen,
  } = useDisclosure();
  const onDelete = () => {
    previewProps.deleteImage();
  };
  return (
    <>
      <ImagePreview
        fileImage={previewProps?.files?.preview}
        title="Image"
        isOpen={isPreviewOpen}
        onOpen={onPreviewOpen}
        onClose={onPreviewClose}
        height={'500px'}
      />
      {(previewProps?.files || previewProps?.value) && (
        <HStack width={'100%'} gap={4}>
          <Box
            px={4}
            display={'flex'}
            w={'100%'}
            py={2}
            bg={'gray.50'}
            borderColor={'gray.200'}
            borderWidth={1}
            flex={1}
            color={'gray.500'}
            _hover={{
              textDecoration: previewProps?.files ? 'underline' : 'none',
            }}
            cursor={'pointer'}
            onClick={onPreviewOpen}
          >
            <Text fontSize={'xs'} noOfLines={1} wordBreak={'break-word'}>
              {previewProps?.files
                ? previewProps?.files?.name
                : previewProps.value
                  ? previewProps.value.split('/').pop()
                  : 'No file chosen'}
            </Text>
          </Box>
          <IconButton
            variant="light_red"
            aria-label="Delete Image"
            icon={<AvatarDelete />}
            onClick={onDelete}
          />
        </HStack>
      )}
    </>
  );
};

export const ForumImageUpload = () => {
  return (
    <VStack
      borderWidth={1}
      borderColor={'gray.300'}
      rounded={'md'}
      flex={1}
      width={'100%'}
      p={8}
    >
      <Upload width={30} height={30} />
      <Text fontSize={'sm'} color={'gray.500'}>
        Upload Image
      </Text>
    </VStack>
  );
};

export const CommentPreviewImage = ({
  previewProps,
}: {
  previewProps: {
    files: (File & { preview: string }) | undefined;
    value: string;
    deleteImage: () => void;
  };
}) => {
  const { isOpen, onClose, onOpen } = useDisclosure();
  return (
    <>
      <ImagePreview
        fileImage={previewProps?.files?.preview}
        title="Image"
        isOpen={isOpen}
        onOpen={onOpen}
        onClose={onClose}
        height={'500px'}
      />
      {previewProps?.files && (
        <HStack width={'100%'} gap={4}>
          <HStack
            display={'flex'}
            w={'100%'}
            gap={0}
            bg={{ md: 'gray.50' }}
            borderColor={'gray.200'}
            borderWidth={{ md: 1 }}
            color={'gray.500'}
          >
            <Box
              p={2}
              cursor={'pointer'}
              _hover={{
                textDecoration: previewProps?.files ? 'underline' : 'none',
              }}
              flex={1}
              onClick={onOpen}
            >
              <Text fontSize={'xs'} noOfLines={1}>
                {previewProps?.files
                  ? previewProps?.files?.name
                  : 'No file chosen'}
              </Text>
            </Box>
            <IconButton
              minW={5}
              onClick={previewProps?.deleteImage}
              h={5}
              aria-label="upload image"
              variant={'ghost'}
              icon={<CharmCross width={20} height={20} />}
            />
          </HStack>
        </HStack>
      )}
    </>
  );
};
