import { useQuery } from '@tanstack/react-query';
import { INSTITUTION_API_ENDPOINTS } from '../../api';
import { httpClient } from '@eduPlatform/lib';
import { pathWithTrailingSlash } from '@eduPlatform/utility/generateRoutes';
import { IAPIResponse } from '@eduPlatform/types';
import { InstitutionType } from '@eduPlatform/features/LandingPage';

const getTopRated = (entity_type: string) => {
  return httpClient.get<IAPIResponse<InstitutionType[]>>(
    pathWithTrailingSlash(INSTITUTION_API_ENDPOINTS.TOP_RATED, { entity_type }),
  );
};

export const useTopRated = (entity_type: string) => {
  return useQuery({
    queryKey: [INSTITUTION_API_ENDPOINTS.TOP_RATED, entity_type],
    queryFn: () => getTopRated(entity_type),
    select: (response) => response?.data?.data,
  });
};
