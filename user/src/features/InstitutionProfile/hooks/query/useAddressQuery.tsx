import {
  DISTRICT_QUERY,
  PROVINCE_QUERY,
} from '@eduPlatform/constants/queryKeys';
import { httpClient } from '@eduPlatform/lib';
import { IAPIPaginationResponseWithData } from '@eduPlatform/types';
import { useQuery } from '@tanstack/react-query';
import { INSTITUTION_API_ENDPOINTS } from '../../api';
import { pathWithTrailingSlash } from '@eduPlatform/utility/generateRoutes';

export type DistrictType = {
  id: number;
  name_en: string;
  province: number;
};

export type ProvinceType = {
  id: number;
  name_en: string;
  province_code: string;
};

const getDistricts = ({ id }: { id: string }) => {
  return httpClient.get<IAPIPaginationResponseWithData<DistrictType[]>>(
    pathWithTrailingSlash(INSTITUTION_API_ENDPOINTS.DISTRICT_LIST, { id }),
  );
};

const useGetDistricts = ({
  id,
  enabled,
}: {
  id: string;
  enabled?: boolean;
}) => {
  return useQuery({
    queryKey: [DISTRICT_QUERY, id],
    queryFn: () => getDistricts({ id }),

    enabled: !!id && enabled,
    select: (response) => response?.data?.data,
  });
};

const getProvinces = () => {
  return httpClient.get<IAPIPaginationResponseWithData<ProvinceType[]>>(
    pathWithTrailingSlash(INSTITUTION_API_ENDPOINTS.PROVINCE_LIST),
  );
};

const useGetProvinces = (enabled?: boolean) => {
  return useQuery({
    queryKey: [PROVINCE_QUERY],
    queryFn: () => getProvinces(),
    select: (response) => response?.data?.data,
    enabled: enabled,
  });
};

export { useGetDistricts, useGetProvinces };
