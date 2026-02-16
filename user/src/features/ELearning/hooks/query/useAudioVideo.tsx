import {
  AUDIO_VIDEO_KEY,
  AUDIO_VIDEO_LIST,
} from '@eduPlatform/constants/queryKeys';
import { httpClient } from '@eduPlatform/lib';
import {
  IAPIPaginationResponseWithData,
  IAPIResponse,
} from '@eduPlatform/types';
import { pathWithTrailingSlash } from '@eduPlatform/utility/generateRoutes';
import { useQuery } from '@tanstack/react-query';
import { E_LEARNING_ENDPOINTS } from '../../api';
import { ArtifactsType, AudioVideoType } from '../../types';

const getAudioVideo = ({
  id,
  entityType,
  type,
  title,
  limit,
  currentPage,
  pageSize,
}: {
  id?: string;
  entityType: string;
  type?: string;
  title?: string;
  limit?: string;
  currentPage?: number;
  pageSize?: number;
}) => {
  return httpClient.get<IAPIPaginationResponseWithData<ArtifactsType[]>>(
    pathWithTrailingSlash(E_LEARNING_ENDPOINTS.AUDIO_VIDEO, {
      entity_type: entityType,
    }),
    {
      params: {
        entity_id: id,
        is_student: 'true',
        title,
        limit,
        type,
        page: currentPage,
        page_size: pageSize,
      },
    },
  );
};

export const useAudioVideo = ({
  id,
  entityType,
  title,
  limit,
  type,
  currentPage,
  pageSize,
}: {
  id?: string;
  entityType: string;
  title?: string;
  limit?: string;
  type?: string;
  currentPage?: number;
  pageSize?: number;
}) => {
  return useQuery({
    queryKey: [
      AUDIO_VIDEO_LIST,
      id,
      entityType,
      title,
      limit,
      type,
      currentPage,
    ],
    queryFn: () =>
      getAudioVideo({
        id,
        entityType,
        title,
        limit,
        type: type,
        currentPage,
        pageSize,
      }),
    select: (response) => {
      return {
        artifacts: response?.data?.data?.results,
        totalCount: response?.data?.data?.count,
      };
    },
  });
};

const getAudioVideoDetail = ({
  id,
  entityType,
  entityId,
}: {
  id?: string;
  entityType: string;
  entityId: string;
}) => {
  return httpClient.get<IAPIResponse<AudioVideoType>>(
    pathWithTrailingSlash(E_LEARNING_ENDPOINTS.AUDIO_VIDEO_DETAIL, {
      entity_type: entityType,
      entity_id: entityId,
      id,
    }),
  );
};

export const useAudioVideoDetail = ({
  entityId,
  entityType,
  id,
}: {
  id?: string;
  entityType: string;
  entityId: string;
}) => {
  return useQuery({
    queryKey: [AUDIO_VIDEO_KEY, id, entityType, entityId],
    queryFn: () => getAudioVideoDetail({ id, entityType, entityId }),
    select: (response) => response?.data?.data,
  });
};
