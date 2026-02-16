import {
  Box,
  Button,
  Card,
  CardBody,
  CardHeader,
  HStack,
  Image,
  SimpleGrid,
  Text,
  VStack,
} from '@chakra-ui/react';
import { HeroBanner } from '@eduPlatform/assets/images';
import { NotificationBing } from '@eduPlatform/assets/svg/NotificationBing';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { colors } from '@eduPlatform/theme';
import { generatePath, useNavigate } from 'react-router-dom';
import { useAddWatchLater } from '../hooks/query/useAddWatchLater';
import { ArtifactsType } from '../types';
import { AudioVideoType } from '@eduPlatform/enum';
import { PlayCircleOutlined, Volume } from '@eduPlatform/assets/svg';

export const AudioVideoList = ({
  audioVideo,
  isSearchHidden,
}: {
  audioVideo: ArtifactsType[];
  isSearchHidden?: boolean;
}) => {
  const navigate = useNavigate();
  const { mutateAsync: addToWatchLater } = useAddWatchLater();

  return (
    <Box width={'100%'}>
      <SimpleGrid
        columns={
          isSearchHidden ? { base: 1, md: 2, xl: 3 } : { base: 1, md: 2 }
        }
        gap={5}
      >
        {audioVideo?.map(
          ({
            title,
            id,
            description,
            entity_type,
            entity_id,
            author,
            type,
          }) => (
            <Card
              key={id}
              cursor={'pointer'}
              rounded={'md'}
              shadow={`0px 6px 32px 0px ${colors.cardShadowColor}`}
            >
              <CardHeader pb={0}>
                <Image src={HeroBanner} h={60} width={'100%'} rounded={'md'} />
              </CardHeader>
              <CardBody
                pt={4}
                display={'flex'}
                flexDirection={'column'}
                width={'100%'}
                gap={2}
                justifyContent={'space-between'}
              >
                <VStack width={'100%'} alignItems={'start'}>
                  <HStack
                    flexWrap={'wrap'}
                    width={'100%'}
                    justifyContent={'space-between'}
                  >
                    <Text
                      fontSize={'sm'}
                      fontWeight={'bold'}
                      wordBreak={'break-word'}
                    >
                      {title}
                    </Text>
                    <Text
                      fontWeight={500}
                      fontSize={'sm'}
                      wordBreak={'break-word'}
                      color={'secondaryColor'}
                    >
                      {author}
                    </Text>
                  </HStack>
                  <Text
                    fontWeight={500}
                    color={'gray.600'}
                    noOfLines={3}
                    fontSize={{ base: 'sm', '2xl': 'md' }}
                    textAlign={'justify'}
                    wordBreak={'break-word'}
                  >
                    {description}
                  </Text>
                </VStack>
                <HStack
                  alignSelf={'end'}
                  flexWrap={'wrap'}
                  justifyContent={'center'}
                  width={'100%'}
                  gap={4}
                >
                  <Button
                    leftIcon={
                      type === AudioVideoType.Video ? (
                        <PlayCircleOutlined color="white" />
                      ) : (
                        <Volume color="white" />
                      )
                    }
                    flex={1}
                    px={4}
                    onClick={() =>
                      navigate(
                        generatePath(
                          ROUTES.PROTECTED.generateFullPath(
                            'AUDIO_VIDEO_DETAIL',
                          ),
                          { entity_id, id, type: entity_type },
                        ),
                      )
                    }
                  >
                    Play Now
                  </Button>
                  <Button
                    px={4}
                    flex={1}
                    variant={'outline'}
                    _hover={{ background: 'primary.200' }}
                    leftIcon={<NotificationBing />}
                    onClick={() =>
                      addToWatchLater({ id, entity_type: 'artifacts' })
                    }
                  >
                    {type === AudioVideoType.Video
                      ? ' Watch Later'
                      : 'Listen Later'}
                  </Button>
                </HStack>
              </CardBody>
            </Card>
          ),
        )}
      </SimpleGrid>
    </Box>
  );
};
