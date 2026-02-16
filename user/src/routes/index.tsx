import { useIsAuthentication } from '@eduPlatform/hooks/useAuthencation';
import { useRoutes } from 'react-router-dom';
import { protectedRoutes } from './protectedRoutes';
import { publicRoutes, unAuthenticatedRoutes } from './publicRoutes';
import { useGetNotification } from '@eduPlatform/hooks';
// import { useRegisterDevice } from '@eduPlatform/hooks/useRegisterDevice';

const AppRoutes = () => {
  useGetNotification();
  // useRegisterDevice();

  const { data: isAuthenticated, isLoading } = useIsAuthentication();
  const routes = isAuthenticated ? protectedRoutes : publicRoutes;

  const allRoutes = [...unAuthenticatedRoutes, ...routes];

  const element = useRoutes(allRoutes);

  if (!isLoading) return element;
};

export { AppRoutes };
