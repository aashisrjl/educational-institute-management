import {
  LMS_HOME_QUERY_KEY,
  LMS_SEARCH_QUERY_KEY,
} from '@eduPlatform/constants/queryKeys';
import { httpClient } from '@eduPlatform/lib';
import { IAPIResponse } from '@eduPlatform/types';
import { useQuery } from '@tanstack/react-query';
import { E_LEARNING_ENDPOINTS } from '../../api';
import { LmsHomePageSearchType, LmsHomePageType } from '../../types';
import { pathWithTrailingSlash } from '@eduPlatform/utility/generateRoutes';

const lmsHomepage = () => {
  return httpClient.get<IAPIResponse<LmsHomePageType>>(
    E_LEARNING_ENDPOINTS.LMS_HOMEPAGE,
  );
};

export const useLmsHomeQuery = () => {
  return useQuery({
    queryKey: [LMS_HOME_QUERY_KEY],
    queryFn: lmsHomepage,
    select: (response) => response?.data?.data,
  });
};

const lmsSearch = (entityType: string, name: string) => {
  return httpClient.get<IAPIResponse<LmsHomePageSearchType[]>>(
    pathWithTrailingSlash(E_LEARNING_ENDPOINTS.LMS_HOMEPAGE_SEARCH, {
      entity_type: entityType,
    }),
    { params: { name } },
  );
};

export const useLmsSearchQuery = (entityType: string, name: string) => {
  return useQuery({
    queryKey: [LMS_SEARCH_QUERY_KEY, entityType, name],
    queryFn: () => lmsSearch(entityType, name),
    select: (response) => response?.data?.data,
    enabled: !!entityType && !!name,
  });
};
