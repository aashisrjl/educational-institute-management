import { INSTITUTION_GALLERY } from '@eduPlatform/constants/queryKeys';
import { httpClient } from '@eduPlatform/lib';
import { IAPIResponse } from '@eduPlatform/types';
import { pathWithTrailingSlash } from '@eduPlatform/utility/generateRoutes';
import { useQuery } from '@tanstack/react-query';
import { INSTITUTION_API_ENDPOINTS } from '../../api';
import { GalleryType } from '../../types';

const getGalleryData = (slug: string, entity_type: string) => {
  return httpClient.get<IAPIResponse<GalleryType[]>>(
    pathWithTrailingSlash(INSTITUTION_API_ENDPOINTS.GALLERY, {
      entity_id: slug,
      entity_type,
    }),
  );
};

export const useGalleryQuery = (slug: string, entity_type: string) => {
  return useQuery({
    queryKey: [INSTITUTION_GALLERY, slug, entity_type],
    queryFn: () => getGalleryData(slug, entity_type),
    select: (response) => response?.data?.data,
  });
};
