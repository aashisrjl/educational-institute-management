import {
  Divider,
  HStack,
  Image,
  SimpleGrid,
  Text,
  VStack,
} from '@chakra-ui/react';
import { SaralSikshyaLogoFull } from '@eduPlatform/assets/images';
import {
  Bookmarks,
  // Call,
  Email,
  Home,
  Location,
  MockExamIcon,
  OnlineExam,
  PhysicalExam,
  ResultIcon,
} from '@eduPlatform/assets/svg';
import { useIsAuthentication } from '@eduPlatform/hooks/useAuthencation';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { colors } from '@eduPlatform/theme';
import { format } from 'date-fns';
import { Link, createSearchParams } from 'react-router-dom';

const quick_links = [
  { icon: <Home />, path: ROUTES.LANDING, name: 'Home' },
  {
    icon: <OnlineExam />,
    path: ROUTES.PROTECTED.generateFullPath('PROFILE'),
    name: 'Online Exam',
    state: 'ONLINE_EXAM',
    isAuthRoute: true,
  },
  {
    icon: <PhysicalExam />,
    path: ROUTES.PROTECTED.generateFullPath('PROFILE'),
    name: 'Physical Exam',
    state: 'PHYSICAL_EXAM',
    isAuthRoute: true,
  },
  {
    icon: <MockExamIcon />,
    path: ROUTES.PROTECTED.generateFullPath('MOCK_EXAM_LIST'),
    name: 'Mock Exam',
  },
  {
    icon: <ResultIcon />,
    path: ROUTES.PROTECTED.generateFullPath('PROFILE'),
    name: 'Results',
    state: 'RESULT',
    isAuthRoute: true,
  },
  {
    icon: <Bookmarks color={colors.gray[700]} />,
    path: ROUTES.PROTECTED.generateFullPath('BOOKMARK'),
    name: 'Bookmarks',
    isAuthRoute: true,
  },
];

const privacy_policy = [
  { path: ROUTES.PUBLIC.PRIVACY_POLICY, name: 'Privacy Policy' },
  { path: ROUTES.PUBLIC.TERMS_AND_CONDITION, name: 'Terms and condition' },
];

const contactDetails = {
  location: 'Bagbazar, Kathmandu, Nepal',
  contactNo: '9851344694, 9851344695',
  email: 'info@saralpathshala.com',
};

export const Footer = () => {
  const { data: isAuthenticated } = useIsAuthentication();
  return (
    <VStack
      width={'100%'}
      gap={10}
      py={14}
      px={{ base: 10, sm: 18, md: 32, lg: 28, xl: 32, '2xl': 56 }}
    >
      <Divider borderBottomColor={'gray.200'} />
      <HStack
        justifyContent={'space-between'}
        width={'100%'}
        alignItems={'start'}
        flexDirection={{ base: 'column', sm: 'row' }}
        gap={{ base: 4, lg: 2 }}
      >
        <VStack alignItems={'start'} gap={4}>
          <Text fontWeight={800}>Contact</Text>
          <VStack alignItems={'start'}>
            <HStack>
              <Location />
              <Text fontSize={'sm'}>{contactDetails?.location}</Text>
            </HStack>
            {/* <HStack>
              <Call color="#4A5568" />
              <Text fontSize={'sm'}>{contactDetails?.contactNo}</Text>
            </HStack> */}
            <HStack>
              <Email />
              <Text fontSize={'sm'} as={'a'} href="mailto:someone@example.com">
                {contactDetails?.email}
              </Text>
            </HStack>
          </VStack>
        </VStack>
        <VStack alignItems={'start'} gap={4}>
          <Text fontWeight={800}>Quick Links</Text>
          <SimpleGrid columns={2} columnGap={14} rowGap={2}>
            {quick_links.map((link) => (
              <HStack
                _hover={{ textDecoration: 'underline' }}
                key={link.name + link.path}
                as={Link}
                to={{
                  pathname:
                    link?.isAuthRoute && !isAuthenticated
                      ? ROUTES.PUBLIC.generateFullPath('LOGIN')
                      : link.path,
                  search: link.state
                    ? createSearchParams({
                        tab: link.state,
                      }).toString()
                    : '',
                }}
                state={link.state}
              >
                {link?.icon}
                <Text fontSize={'sm'}>{link.name}</Text>
              </HStack>
            ))}
          </SimpleGrid>
        </VStack>
        <VStack alignItems={'start'} gap={4}>
          <Text fontWeight={800}>Privacy Notice</Text>
          <VStack alignItems={'start'}>
            {privacy_policy.map((link) => (
              <Text
                as={Link}
                _hover={{ textDecoration: 'underline' }}
                key={link.name + link.path}
                fontSize={'sm'}
                to={link.path}
              >
                {link.name}
              </Text>
            ))}
          </VStack>
        </VStack>
      </HStack>
      <Divider borderBottomColor={'gray.200'} />
      <HStack justifyContent={'space-between'} width={'100%'}>
        <Image height={50} src={SaralSikshyaLogoFull} />
        <Text fontSize={'sm'}>
          &#169; {format(new Date(), 'yyyy')} Saral Pathshala. All rights
          reserved.
        </Text>
      </HStack>
    </VStack>
  );
};
