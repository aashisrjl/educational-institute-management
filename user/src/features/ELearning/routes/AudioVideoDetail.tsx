import { Spinner, Text, VStack } from '@chakra-ui/react';
import { BreadCrumb } from '@eduPlatform/components/Elements/Breadcrumb';
import { AppLayout } from '@eduPlatform/components/Elements/Layout/AppLayout';
import { useParams } from 'react-router-dom';
import { AudioVideoList } from '../components/AudioVideoList';
import { MediaPlayer } from '../components/MediaPlayer';
import {
  useAudioVideo,
  useAudioVideoDetail,
} from '../hooks/query/useAudioVideo';
import { NotFound } from '@eduPlatform/components/ErrorPage';
import { ELearningComponent } from '../components/ELearningComponent';

export const AudioVideoDetail = () => {
  const { entity_id, id, type } = useParams();
  const { data: audioVideo } = useAudioVideoDetail({
    entityId: entity_id ?? '',
    id,
    entityType: type ?? '',
  });
  const { data: audioVideoList, isLoading } = useAudioVideo({
    entityType: type ?? '',
    limit: '3',
  });
  return (
    <VStack width={'100%'}>
      <AppLayout>
        <BreadCrumb breadcrumb={['E_LEARNING', 'AUDIO_VIDEO_DETAIL']} />
        <VStack gap={8} alignItems={'start'} width={'100%'}>
          <Text fontSize={'xl'} fontWeight={700}>
            {audioVideo?.title}
          </Text>
          <MediaPlayer
            url={audioVideo?.url ?? ''}
            file={audioVideo?.file ?? ''}
            type={audioVideo?.type ?? ''}
            height={{ base: '300px', lg: '600px' }}
            maxH={'600px'}
            width={'unset'}
          />
        </VStack>
      </AppLayout>
      <ELearningComponent
        componentProps={{
          background: 'lightBlue',
          gap: 4,
          alignItems: 'start',
          width: '100%',
        }}
      >
        <Text fontWeight={500}>Suggested Audio and Video</Text>
        {isLoading ? (
          <Spinner />
        ) : !audioVideoList?.artifacts?.length ? (
          <NotFound />
        ) : (
          <AudioVideoList
            isSearchHidden={true}
            audioVideo={audioVideoList?.artifacts ?? []}
          />
        )}
      </ELearningComponent>
    </VStack>
  );
};
