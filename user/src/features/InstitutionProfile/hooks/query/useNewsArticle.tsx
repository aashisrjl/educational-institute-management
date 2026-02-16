import {
  NEWS_AND_ARTICLE_KEY,
  NEWS_DETAILS,
} from '@eduPlatform/constants/queryKeys';
import { httpClient } from '@eduPlatform/lib';
import { IAPIResponse } from '@eduPlatform/types';
import { pathWithTrailingSlash } from '@eduPlatform/utility/generateRoutes';
import { useQuery } from '@tanstack/react-query';
import { INSTITUTION_API_ENDPOINTS } from '../../api';
import { NewsArticleType } from '../../types';

const newsDetails = (id: number) => {
  return httpClient.get<IAPIResponse<NewsArticleType>>(
    pathWithTrailingSlash(INSTITUTION_API_ENDPOINTS.NEWS_DETAILS, { id: id }),
  );
};

const getNewArticleList = (slug: string, entity_type: string) => {
  return httpClient.get<IAPIResponse<NewsArticleType[]>>(
    pathWithTrailingSlash(INSTITUTION_API_ENDPOINTS.NEWS_AND_ARTICLE, {
      entity_id: slug,
      entity_type,
    }),
  );
};

export const useNewsDetails = (id: number) => {
  return useQuery({
    queryKey: [NEWS_DETAILS, id],
    queryFn: () => newsDetails(id),
    select: (response) => response?.data?.data,
  });
};

export const useNewsAndArticle = (slug: string, entity_type: string) => {
  return useQuery({
    queryKey: [NEWS_AND_ARTICLE_KEY, slug, entity_type],
    queryFn: () => getNewArticleList(slug, entity_type),
    select: (response) => response?.data?.data,
  });
};
