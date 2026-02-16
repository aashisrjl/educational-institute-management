import { VIEW_PROFILE_KEY } from '@eduPlatform/constants/queryKeys';
import { httpClient } from '@eduPlatform/lib';
import { useQuery } from '@tanstack/react-query';
import { PROFILE_API_ENDPOINT } from '../../api';
import { IAPIResponse } from '@eduPlatform/types';
import { UserProfileType } from '../../type';

const viewProfile = () => {
  return httpClient.get<IAPIResponse<UserProfileType>>(
    PROFILE_API_ENDPOINT.VIEW_PROFILE,
  );
};

export const useViewProfileQuery = () => {
  return useQuery({
    queryKey: [VIEW_PROFILE_KEY],
    queryFn: viewProfile,
    select: (response) => response?.data?.data,
    staleTime: Infinity,
  });
};
