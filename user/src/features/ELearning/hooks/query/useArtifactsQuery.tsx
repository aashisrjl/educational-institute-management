import {
  ARTIFACTS_QUERY_KEY,
  NOTES_QUERY_KEY,
} from '@eduPlatform/constants/queryKeys';
import { httpClient } from '@eduPlatform/lib';
import { IAPIPaginationResponseWithData } from '@eduPlatform/types';
import { pathWithTrailingSlash } from '@eduPlatform/utility/generateRoutes';
import { useQuery } from '@tanstack/react-query';
import { E_LEARNING_ENDPOINTS } from '../../api';
import { artifactsSize } from '../../constants';
import { ArtifactsType, NotesType } from '../../types';

const getArtifacts = ({
  id,
  entityType,
  type,
  title,
  currentPage,
}: {
  id?: string;
  entityType: string;
  type: string;
  title?: string;
  currentPage: number;
}) => {
  return httpClient.get<IAPIPaginationResponseWithData<ArtifactsType[]>>(
    pathWithTrailingSlash(E_LEARNING_ENDPOINTS.ARTIFACTS, {
      entity_type: entityType,
    }),
    {
      params: {
        type,
        entity_id: id,
        is_student: 'true',
        title,
        page: currentPage,
        page_size: artifactsSize,
      },
    },
  );
};

export const useArtifactsQuery = ({
  id,
  entityType,
  type,
  title,
  currentPage,
}: {
  id?: string;
  entityType: string;
  type: string;
  title?: string;
  currentPage: number;
}) => {
  return useQuery({
    queryKey: [ARTIFACTS_QUERY_KEY, id, entityType, type, title, currentPage],
    queryFn: () => getArtifacts({ id, entityType, type, title, currentPage }),
    select: (response) => {
      return {
        artifacts: response?.data?.data?.results,
        totalCount: response?.data?.data?.count,
      };
    },
  });
};

const getNotes = ({
  id,
  entityType,
  name,
  currentPage,
}: {
  id: string;
  entityType: string;
  name?: string;
  currentPage: number;
}) => {
  return httpClient.get<IAPIPaginationResponseWithData<NotesType[]>>(
    pathWithTrailingSlash(E_LEARNING_ENDPOINTS.NOTES, {
      entity_type: entityType,
    }),
    {
      params: {
        entity_id: id,
        is_student: 'true',
        name,
        page: currentPage,
        page_size: artifactsSize,
      },
    },
  );
};

export const useNotesQuery = ({
  id,
  entityType,
  name,
  currentPage,
}: {
  id: string;
  entityType: string;
  name?: string;
  currentPage: number;
}) => {
  return useQuery({
    queryKey: [NOTES_QUERY_KEY, id, entityType, name, currentPage],
    queryFn: () => getNotes({ id, entityType, name, currentPage }),
    select: (response) => {
      return {
        artifacts: response?.data?.data?.results,
        totalCount: response?.data?.data?.count,
      };
    },
  });
};
