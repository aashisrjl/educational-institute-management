import { AUTHENTICATION_KEY } from '@eduPlatform/constants/queryKeys';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { TokenService } from '@eduPlatform/utility/storage';
import { useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';

export const useLogoutQuery = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const logout = async () => {
    TokenService.logout();
    await queryClient.setQueryData([AUTHENTICATION_KEY], () => false);
    queryClient.removeQueries();
    localStorage.clear();
    navigate(ROUTES.LANDING);
  };
  return { logout };
};
