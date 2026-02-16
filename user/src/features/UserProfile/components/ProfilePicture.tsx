import { Avatar, Box, HStack, IconButton, Text } from '@chakra-ui/react';
import { AvatarDelete } from '@eduPlatform/assets/svg';
import { imagePath } from '@eduPlatform/utility/imagePath';

export const ProfilePicturePreview = ({
  previewProps,
}: {
  previewProps: {
    files: (File & { preview: string }) | undefined;
    value: string;
    deleteImage: () => void;
  };
}) => {
  return (
    <Box position={'relative'}>
      {previewProps?.files ? (
        <Avatar
          maxH={96}
          size={'2xl'}
          src={previewProps?.files.preview}
          onLoad={() => {
            URL.revokeObjectURL(previewProps?.files?.preview ?? '');
          }}
          background={'gray.300'}
        />
      ) : (
        <Avatar
          size={'2xl'}
          background={'gray.300'}
          src={imagePath(previewProps?.value)}
        />
      )}
      {previewProps.files && (
        <Box position={'absolute'} bottom={-1} right={{ base: 1, '2xl': 1 }}>
          <IconButton
            icon={<AvatarDelete />}
            aria-label="upload"
            variant={'ghost'}
            p={0}
            onClick={previewProps?.deleteImage}
          />
        </Box>
      )}
    </Box>
  );
};

export const Remarks = () => {
  return (
    <>
      <HStack alignItems={'start'}>
        <Text
          fontSize={'sm'}
          color={'gray.400'}
          fontWeight={500}
          textAlign={{ base: 'center', sm: 'justify' }}
        >
          <Text color={'primaryColor'} as={'span'}>
            Note:{' '}
          </Text>
          Remember, the photo you choose will appear on your exam admit card.
        </Text>
      </HStack>
      <Text
        fontSize={'sm'}
        color={'gray.400'}
        fontWeight={500}
        display={{ base: 'none', sm: 'flex' }}
      >
        At least 256 * 256px PNG or JPG file.
      </Text>
    </>
  );
};
