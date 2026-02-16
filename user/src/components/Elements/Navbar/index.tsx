import {
  Box,
  Button,
  Flex,
  Image,
  Text,
  useBreakpointValue,
} from '@chakra-ui/react';
import { LogoTransparent } from '@eduPlatform/assets/images';
import { useGetNotificationCount } from '@eduPlatform/features/Notification';
import { useIsVisibleInScreen } from '@eduPlatform/hooks';
import { useIsAuthentication } from '@eduPlatform/hooks/useAuthencation';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { colors } from '@eduPlatform/theme';
import { CSSProperties, RefObject, useEffect, useRef, useState } from 'react';
import {
  matchRoutes,
  Outlet,
  PathPattern,
  useLocation,
  useNavigate,
} from 'react-router-dom';
import { useDebounce } from 'react-use';
import { NotificationBell } from '../Heading/NotificationBell';
import { MegaMenu } from './MegaMenu';
import { ProfileIcon } from './Profile';
import './style.css';

export const NavBar = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useIsVisibleInScreen(ref);
  const { data: isAuthenticated } = useIsAuthentication();
  const navHeight = document.getElementById('navbar_main')?.clientHeight ?? 0;
  const { data: notificationCount } = useGetNotificationCount(isAuthenticated);

  const [handleScroll] = useDebounce(
    () => {
      setScrollY(window.scrollY);
    },
    100,
    [window.scrollY],
  );

  const path = useLocation().pathname;
  const darkThemeRoutes: PathPattern<string>[] = [
    { path: ROUTES.LANDING },
    { path: ROUTES.INSTITUTION.COURSE },
    { path: ROUTES.INSTITUTION.SCHOOL_PROFILE },
    { path: ROUTES.INSTITUTION.UNIVERSITY_PROFILE },
    { path: ROUTES.INSTITUTION.COLLEGE_PROFILE },
    { path: ROUTES.PROTECTED.generateFullPath('E_LEARNING') },
    { path: ROUTES.PROTECTED.generateFullPath('ADMISSION_TEST') },
    { path: ROUTES.PROTECTED.generateFullPath('COURSE') },
  ];
  const isDarkTheme = !!matchRoutes(darkThemeRoutes, path);

  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const navigate = useNavigate();
  const displaySpan = useBreakpointValue({ base: 'inline', sm: 'none' });

  return (
    <Box position={'absolute'} zIndex={20} width={'100%'} display={'flex'}>
      <Flex
        id="navbar_main"
        justifyContent={'space-between'}
        alignItems={'center'}
        width={'100%'}
        px={{ base: 0, sm: 18, md: 32, lg: 28, xl: 32, '2xl': 56 }}
        style={
          (!isVisible
            ? {
                position: 'fixed',
                backgroundColor: colors.gray['700'],
                top: !isVisible
                  ? scrollY - navHeight * 2 > 0
                    ? 0
                    : scrollY - navHeight * 2
                  : 0,
              }
            : {}) as CSSProperties | undefined
        }
      >
        <Flex
          height={'100%'}
          visibility={isVisible ? 'hidden' : 'visible'}
          onClick={() => navigate('/')}
          cursor={'pointer'}
          pl={10}
        >
          <Image
            alignSelf={'center'}
            src={LogoTransparent}
            width={{ base: 28, lg: 32 }}
            height={{ base: 8 }}
          />
        </Flex>
        <Flex gap={{ base: '0', sm: '3' }} paddingY={2} alignItems={'center'}>
          <Button
            variant={'primary'}
            size={{ base: 'sm', lg: 'md' }}
            display={{
              base: 'none',
              xl: `${isAuthenticated && isDarkTheme && 'flex'}`,
            }}
            onClick={() =>
              navigate(ROUTES.PROTECTED.generateFullPath('PROFILE'))
            }
          >
            Go To Dashboard
          </Button>
          <MegaMenu
            isVisible={isVisible}
            isDarkTheme={isDarkTheme}
            isAuthenticated={isAuthenticated}
          />
          {isAuthenticated && (
            <NotificationBell count={notificationCount ?? 0} />
          )}
          {isAuthenticated ? (
            <ProfileIcon isDarkTheme={isDarkTheme} isVisible={isVisible} />
          ) : (
            <>
              <Button
                variant={'outline'}
                color={isDarkTheme || !isVisible ? 'white' : 'gray.500'}
                size={{ base: 'sm', lg: 'md' }}
                borderColor={{
                  base: 'transparent',
                  md: isDarkTheme || !isVisible ? 'white' : 'gray.500',
                }}
                onClick={() =>
                  navigate(ROUTES.PUBLIC.generateFullPath('REGISTER'))
                }
              >
                Sign up
              </Button>
              <Text
                color={isDarkTheme || !isVisible ? 'white' : 'gray.500'}
                display={displaySpan}
              >
                /
              </Text>
              <Button
                variant={'outline'}
                color={{
                  base: isDarkTheme || !isVisible ? 'white' : 'gray.500',
                  md: 'white',
                }}
                size={{ base: 'sm', lg: 'md' }}
                borderColor={{ base: 'transparent', sm: 'white' }}
                background={{ base: 'transparent', sm: 'primary.500' }}
                onClick={() =>
                  navigate(ROUTES.PUBLIC.generateFullPath('LOGIN'))
                }
              >
                Sign in
              </Button>
            </>
          )}
        </Flex>
      </Flex>
      <div ref={ref as RefObject<HTMLDivElement>}></div>
      <Outlet />
    </Box>
  );
};
