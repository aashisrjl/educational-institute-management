import { AUTHENTICATION_KEY } from '@eduPlatform/constants/queryKeys';
import { TokenService } from '@eduPlatform/utility';
import { useQuery } from '@tanstack/react-query';

const authentication = () => {
  return !!TokenService.getToken();
};

export const useIsAuthentication = () => {
  return useQuery({
    queryKey: [AUTHENTICATION_KEY],
    queryFn: authentication,
  });
};
