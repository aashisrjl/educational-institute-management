import { Box, Button, HStack, Text, VStack } from '@chakra-ui/react';
import { ExploreCardProps } from '../../types';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { useIsAuthentication } from '@eduPlatform/hooks/useAuthencation';
import { generateSearchParams } from '@eduPlatform/utility/generateSearchParams';

export const ExploreCards = ({
  icon,
  title,
  subtitle,
  buttonText,
  link,
  path,
}: ExploreCardProps) => {
  const navigate = useNavigate();
  const { data: isAuthenticated } = useIsAuthentication();
  return (
    <HStack
      background={'lightBlue'}
      flex={1}
      height={'100%'}
      py={7}
      px={8}
      borderRadius={8}
      width={'100%'}
      flexDirection={{ base: 'column', md: 'row' }}
      gap={{ base: 4, md: 2 }}
    >
      <Box height={{ md: 32 }} display={'flex'} alignItems={'center'}>
        {icon}
      </Box>
      <VStack gap={8} alignItems={'start'}>
        <VStack alignItems={'start'}>
          <Text fontSize={'lg'} fontWeight={800}>
            {title}
          </Text>
          <Text fontSize={'sm'}>{subtitle}</Text>
        </VStack>
        <Button
          onClick={() =>
            isAuthenticated
              ? navigate({
                  pathname: path,
                  search:
                    link &&
                    generateSearchParams({
                      tab: link === 'live-exam' ? 'ONLINE_EXAM' : 'MOCK_EXAM',
                    }),
                })
              : navigate(ROUTES.PUBLIC.generateFullPath('LOGIN'))
          }
        >
          {buttonText}
        </Button>
      </VStack>
    </HStack>
  );
};
