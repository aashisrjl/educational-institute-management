import {
  INSTITUTION_LIST_KEY,
  SEARCH_INSTITUTIONS_LANDING,
} from '@eduPlatform/constants/queryKeys';
import { httpClient } from '@eduPlatform/lib';
import { useQuery } from '@tanstack/react-query';
import { LANDING_API_ENDPOINTS } from '../../api';
import { IAPIResponse } from '@eduPlatform/types';
import { InstitutionType, SearchInstitutionType } from '../../types';
import { pathWithTrailingSlash } from '@eduPlatform/utility/generateRoutes';

type InstitutionDataType = { type: string; isFeatured: boolean };

const getInstitutionList = (data: InstitutionDataType) => {
  return httpClient.get<IAPIResponse<InstitutionType[]>>(
    pathWithTrailingSlash(LANDING_API_ENDPOINTS.INSTITUTION_LIST, {
      institution_type: data.type,
    }),
    {
      params: {
        is_featured: data.isFeatured,
      },
    },
  );
};

const getSearchedInstitutions = (entity_type: string, name: string) => {
  return httpClient.get<IAPIResponse<SearchInstitutionType[]>>(
    pathWithTrailingSlash(LANDING_API_ENDPOINTS.SEARCH_INSTITUTION, {
      entity_type,
    }),
    { params: { name } },
  );
};

export const useInstitutionList = (data: InstitutionDataType) => {
  return useQuery({
    queryKey: [INSTITUTION_LIST_KEY, data.isFeatured, data.type],
    queryFn: () => getInstitutionList(data),
    select: (response) => response?.data?.data,
  });
};

export const useSearchInstitutions = (entity_type: string, name: string) => {
  return useQuery({
    queryKey: [SEARCH_INSTITUTIONS_LANDING, entity_type, name],
    queryFn: () => getSearchedInstitutions(entity_type, name),
    select: (response) => response?.data?.data,
    enabled: !!entity_type && !!name,
  });
};
