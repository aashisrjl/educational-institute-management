import { EDUCATION_LEVEL } from '@eduPlatform/constants/queryKeys';
import { httpClient } from '@eduPlatform/lib';
import { useQuery } from '@tanstack/react-query';
import { AUTH_API_ENDPOINT } from '../../api';
import { pathWithTrailingSlash } from '@eduPlatform/utility/generateRoutes';

export const get_education_level = (id?: number) => {
  return httpClient.get(
    pathWithTrailingSlash(AUTH_API_ENDPOINT.EDUCATION_LEVEL, {
      id: id ? id?.toString() : '',
    }),
  );
};

export const useGetEducationLevel = (id?: number) => {
  return useQuery({
    queryKey: [EDUCATION_LEVEL, id],
    queryFn: () => get_education_level(id),
    select: (response) => response?.data?.data,
  });
};
