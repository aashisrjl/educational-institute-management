import { Box, Image, VStack } from '@chakra-ui/react';
import {
  AuthBackground,
  SaralSikshyaLogoFull,
} from '@eduPlatform/assets/images';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { colors } from '@eduPlatform/theme';
import { useNavigate } from 'react-router-dom';
export const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  const navigate = useNavigate();
  return (
    <Box
      display={'flex'}
      alignItems={'center'}
      justifyContent={'center'}
      minHeight={'100dvh'}
      width={'100%'}
      overflowY={'hidden'}
      backgroundImage={AuthBackground}
    >
      <VStack
        background={'white'}
        boxShadow={`0px 8px 64px 0px ${colors.cardShadowColor}`}
        justifyContent={'space-between'}
        width={{ base: '90%', sm: '80%', md: '70%', xl: '60%' }}
        height={'fit-content'}
        px={10}
        py={{ base: 10, '2xl': 14 }}
        gap={5}
        borderRadius={'xl'}
        alignItems={'start'}
      >
        <Image
          src={SaralSikshyaLogoFull}
          h={{ base: '10', '2xl': 12 }}
          cursor={'pointer'}
          onClick={() => navigate(ROUTES.LANDING)}
        />
        {children}
      </VStack>
    </Box>
  );
};
