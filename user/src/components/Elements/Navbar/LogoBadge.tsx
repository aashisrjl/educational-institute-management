import { Box, BoxProps, Button, HStack, Image, Text } from '@chakra-ui/react';
import { LogoTransparent } from '@eduPlatform/assets/images';
import { ArrowLeft } from '@eduPlatform/assets/svg';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import {
  matchRoutes,
  PathPattern,
  useLocation,
  useNavigate,
} from 'react-router-dom';

export const LogoBadge = ({ ...rest }: BoxProps) => {
  const navigate = useNavigate();
  const path = useLocation();
  const routes: PathPattern<string>[] = [
    { path: ROUTES.INSTITUTION.COURSE },
    { path: ROUTES.INSTITUTION.SCHOOL_PROFILE },
    { path: ROUTES.INSTITUTION.UNIVERSITY_PROFILE },
    { path: ROUTES.INSTITUTION.COLLEGE_PROFILE },
    { path: ROUTES.PROTECTED.generateFullPath('E_LEARNING') },
    { path: ROUTES.PROTECTED.generateFullPath('ADMISSION_TEST') },
    { path: ROUTES.PROTECTED.generateFullPath('COURSE') },
  ];
  const hasBackButton = !!matchRoutes(routes, path);

  return (
    <Box
      display={'flex'}
      height={{ base: '50px', md: '60px', xl: '80px' }}
      width={{ base: '170px', md: '350px', lg: '460px' }}
      {...rest}
      boxShadow={{ base: 'none', md: '0px 4px 25px 0px #00000014' }}
      left={0}
      zIndex={20}
      top={0}
      background={{ base: 'transparent', lg: 'white' }}
      borderBottomRightRadius={100}
      alignItems={'center'}
      justifyContent={'center'}
    >
      <HStack>
        {hasBackButton && (
          <Button
            left={10}
            position={{ md: 'absolute' }}
            gap={1}
            fontSize={'sm'}
            fontWeight={700}
            height={8}
            px={{ base: 0, md: 2 }}
            top={{ base: 3, md: 3, xl: 6 }}
            zIndex={24}
            onClick={() => navigate(-1)}
            variant={{ md: 'primary_light' }}
            color={{ base: 'white', md: 'primary.500' }}
          >
            <ArrowLeft width={15} />
            <Text display={{ base: 'none', lg: 'block' }}>Go Back</Text>
          </Button>
        )}
        <Image
          onClick={() => navigate(ROUTES.LANDING)}
          cursor={'pointer'}
          src={LogoTransparent}
          display={'flex'}
          height={{ base: '25px', md: '30px', xl: '40px' }}
          width={{ base: '90px', md: '130px', xl: '160px' }}
        />
      </HStack>
    </Box>
  );
};
