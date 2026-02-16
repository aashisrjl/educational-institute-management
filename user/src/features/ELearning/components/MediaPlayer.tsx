import { Box, Image, VStack } from '@chakra-ui/react';
import { HeroBanner } from '@eduPlatform/assets/images';
import { generateEmbedUrl } from '@eduPlatform/utility/generateEmbedUrl';
import { imagePath } from '@eduPlatform/utility/imagePath';

export const MediaPlayer = ({
  type,
  url,
  file,
  width,
  maxH,
  height,
}: {
  type: string;
  url?: string;
  file?: string;
  width?: Record<string, string> | string | number;
  maxH?: Record<string, string> | string | number;
  height?: Record<string, string> | string | number;
}) => {
  return (
    <VStack
      flex={width ?? { lg: '60%' }}
      width={'100%'}
      maxH={maxH ?? '500px'}
      rounded={'lg'}
      height={height ?? '450px'}
      background={'black'}
    >
      {type === 'audio' && file ? (
        <Box
          width={'100%'}
          display={'flex'}
          rounded={'lg'}
          height={'100%'}
          position={'relative'}
        >
          <Image src={HeroBanner} width={'100%'} rounded={'lg'} />
          <Box
            as={'audio'}
            controls
            position={'absolute'}
            bottom={2}
            width={'100%'}
            rounded={'sm'}
            px={5}
            css={{
              '&::-webkit-media-controls-enclosure': {
                backgroundColor: '#404040',
                borderRadius: '6px',
              },
            }}
          >
            <source type="audio/mpeg" src={imagePath(file)} />
          </Box>
        </Box>
      ) : (
        <Box
          width={'100%'}
          display={'flex'}
          rounded={'lg'}
          height={'100%'}
          as={'iframe'}
          src={
            url &&
            generateEmbedUrl({
              url: url,
            })
          }
          title="YouTube video player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        />
      )}
    </VStack>
  );
};
