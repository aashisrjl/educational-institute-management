import { LIVE_QUERY_KEY } from '@eduPlatform/constants/queryKeys';
import { httpClient } from '@eduPlatform/lib';
import { IAPIPaginationResponseWithData } from '@eduPlatform/types';
import { pathWithTrailingSlash } from '@eduPlatform/utility/generateRoutes';
import { useQuery } from '@tanstack/react-query';
import { E_LEARNING_ENDPOINTS } from '../../api';
import { artifactsSize } from '../../constants';
import { LiveClassesType } from '../../types';

const getLiveClasses = ({
  id,
  entityType,
  name,
  currentPage,
}: {
  id: string | string[];
  entityType: string;
  name?: string;
  currentPage: number;
}) => {
  return httpClient.get<IAPIPaginationResponseWithData<LiveClassesType[]>>(
    pathWithTrailingSlash(E_LEARNING_ENDPOINTS.LIVE_CLASSES, {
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

export const useLiveClassesQuery = ({
  id,
  entityType,
  name,
  currentPage,
}: {
  id: string | string[];
  entityType: string;
  name?: string;
  currentPage: number;
}) => {
  return useQuery({
    queryKey: [LIVE_QUERY_KEY, id, entityType, name, currentPage],
    queryFn: () => getLiveClasses({ id, entityType, name, currentPage }),
    select: (response) => {
      return {
        artifacts: response?.data?.data?.results,
        totalCount: response?.data?.data?.count,
      };
    },
  });
};
