import { MATERIALS_QUERY_KEY } from '@eduPlatform/constants/queryKeys';
import { httpClient } from '@eduPlatform/lib';
import { pathWithTrailingSlash } from '@eduPlatform/utility/generateRoutes';
import { useQuery } from '@tanstack/react-query';
import { E_LEARNING_ENDPOINTS } from '../../api';
import { IAPIResponse } from '@eduPlatform/types';
import { LMSMaterialsListType, LmsMaterialType } from '../../types';
import { Materials } from '@eduPlatform/enum';

const getMaterialsList = (id: number, entityType: string) => {
  return httpClient.get<IAPIResponse<LmsMaterialType>>(
    pathWithTrailingSlash(E_LEARNING_ENDPOINTS.MATERIALS, {
      entity_id: id,
      entity_type: entityType,
    }),
  );
};

export const useMaterialQuery = (id: number, entityType: string) => {
  return useQuery({
    queryKey: [MATERIALS_QUERY_KEY, id, entityType],
    queryFn: () => getMaterialsList(id, entityType),
    select: (response) => response?.data?.data,
  });
};

const getAllMaterialsList = (entityType: string) => {
  return httpClient.get<IAPIResponse<LMSMaterialsListType[]>>(
    entityType === Materials.course
      ? E_LEARNING_ENDPOINTS.COURSE
      : E_LEARNING_ENDPOINTS.ADMISSION_TEST,
  );
};

export const useAllMaterialQuery = (entityType: string) => {
  return useQuery({
    queryKey: [MATERIALS_QUERY_KEY, entityType],
    queryFn: () => getAllMaterialsList(entityType),
    select: (response) => response?.data?.data,
  });
};
