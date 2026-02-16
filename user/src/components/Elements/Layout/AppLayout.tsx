import { BoxProps, StackProps, VStack } from '@chakra-ui/react';
import { ScrollToTop } from '../ScrollToTop';
import { LogoBadge } from '../Navbar/LogoBadge';
import { BreadCrumb } from '../Breadcrumb';
import {
  InstitutionRoutes,
  ProtectedRoutes,
  ROUTES,
} from '@eduPlatform/routes/routes.constant';
import { LandingExams } from '@eduPlatform/features/LandingPage';
import { useLocation } from 'react-router-dom';

export const AppLayout = ({
  breadcrumb,
  breadcrumbText,
  children,
  parentProps,
  childContainerProps,
  logoBadgeProps,
  onClickBackButton,
  hideBackButton,
}: {
  breadcrumb?: Array<keyof ProtectedRoutes | keyof InstitutionRoutes>;
  breadcrumbText?: string;
  children: React.ReactNode;
  parentProps?: StackProps;
  childContainerProps?: StackProps;
  logoBadgeProps?: BoxProps;
  onClickBackButton?: () => void;
  hideBackButton?: boolean;
}) => {
  const pathname = useLocation().pathname;
  const excludeButtonRoutes = [
    ROUTES.PROTECTED.generateFullPath('LIVE_EXAM'),
    ROUTES.PROTECTED.generateFullPath('MOCK_EXAM'),
  ];
  return (
    <VStack gap={4} width={'100%'} alignItems={'start'} {...parentProps}>
      <ScrollToTop />
      <LogoBadge {...logoBadgeProps} />
      <VStack
        width={'100%'}
        alignItems={'start'}
        pb={'60px'}
        gap={4}
        px={{ base: 6, sm: 10, md: 24, lg: 28, xl: 32, '2xl': 56 }}
        {...childContainerProps}
      >
        {breadcrumb && (
          <BreadCrumb
            breadcrumb={breadcrumb}
            breadcrumbText={breadcrumbText}
            onClickBackButton={onClickBackButton}
            hideBackButton={hideBackButton}
          />
        )}
        {children}
        {!excludeButtonRoutes.includes(pathname) && <LandingExams />}
      </VStack>
    </VStack>
  );
};
