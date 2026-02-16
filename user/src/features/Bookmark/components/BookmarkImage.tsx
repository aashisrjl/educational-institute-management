import { Box, Image } from '@chakra-ui/react';
import { QuestionImage } from '@eduPlatform/assets/images';
import { imagePath } from '@eduPlatform/utility/imagePath';

export const BookmarkImage = ({ image }: { image: string }) => {
  return (
    <Box
      display={'flex'}
      height={48}
      backgroundImage={!image ? QuestionImage : ''}
      gap={4}
    >
      <Image
        loading="lazy"
        src={imagePath(image)}
        w={48}
        height={'100%'}
        borderRadius={'16px'}
      />
    </Box>
  );
};
