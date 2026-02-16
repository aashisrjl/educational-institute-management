import {
  Box,
  HStack,
  IconButton,
  Popover,
  PopoverArrow,
  PopoverBody,
  PopoverCloseButton,
  PopoverContent,
  PopoverTrigger,
  SimpleGrid,
  Text,
  useDisclosure,
  VStack,
} from '@chakra-ui/react';
import {
  Bookmarks,
  CollegeIcon,
  CourseIcon,
  ForumIcon,
  MegaMenuGrey,
  MegaMenuIcon,
  MockExamIcon,
  OnlineExam,
  PhysicalExam,
  ResultIcon,
  School,
  University,
} from '@eduPlatform/assets/svg';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { generateSearchParams } from '@eduPlatform/utility/generateSearchParams';
import { useNavigate } from 'react-router-dom';
import { MegaMenuItemType, MegaMenuProps } from './types';
import { pathWithTrailingSlash } from '@eduPlatform/utility/generateRoutes';
import { Institutions } from '@eduPlatform/enum';
import { colors } from '@eduPlatform/theme';

const megaMenuItem: MegaMenuItemType[] = [
  {
    icon: <CollegeIcon width={'20'} />,
    title: 'Top Colleges',
    path: pathWithTrailingSlash(ROUTES.INSTITUTION.INSTITUTION_LIST, {
      entity_type: Institutions.college,
    }),
  },
  {
    icon: <OnlineExam width={'20'} />,
    title: 'Online Exams',
    path: ROUTES.PROTECTED.generateFullPath('PROFILE'),
    state: 'ONLINE_EXAM',
    authRequired: true,
  },
  {
    icon: <University width={'16'} />,
    title: 'Top Universities',
    path: pathWithTrailingSlash(ROUTES.INSTITUTION.INSTITUTION_LIST, {
      entity_type: Institutions.university,
    }),
  },
  {
    icon: <PhysicalExam width={'16'} height={'16'} />,
    title: 'Physical Exams',
    state: 'PHYSICAL_EXAM',
    path: ROUTES.PROTECTED.generateFullPath('PROFILE'),
    authRequired: true,
  },
  {
    icon: <School width={'20'} />,
    title: 'Top Schools',
    path: pathWithTrailingSlash(ROUTES.INSTITUTION.INSTITUTION_LIST, {
      entity_type: Institutions.school,
    }),
  },
  {
    icon: <MockExamIcon width={'18'} />,
    title: 'Mock Exams',
    path: ROUTES.PROTECTED.generateFullPath('MOCK_EXAM_LIST'),
    authRequired: true,
  },
  {
    icon: <CourseIcon />,
    title: 'Courses',
    path: ROUTES.INSTITUTION.COURSE_LIST,
  },
  {
    icon: <ResultIcon width={'20'} />,
    title: 'Exam Results',
    state: 'RESULT',
    path: ROUTES.PROTECTED.generateFullPath('PROFILE'),
    authRequired: true,
  },
  {
    icon: <ForumIcon width={'20'} />,
    title: 'Forums',
    path: ROUTES.PROTECTED.generateFullPath('FORUMS'),
    authRequired: true,
  },
  {
    icon: <Bookmarks color={colors.black} />,
    title: 'Bookmarks',
    path: ROUTES.PROTECTED.generateFullPath('BOOKMARK'),
    authRequired: true,
  },
];

export const MegaMenu = ({
  isDarkTheme,
  isVisible,
  isAuthenticated,
}: MegaMenuProps) => {
  const { onClose, isOpen, onToggle } = useDisclosure();
  const navigate = useNavigate();
  const onLinkClick = ({
    path,
    state,
    authRequired,
  }: {
    path: string;
    state?: string;
    authRequired?: boolean;
  }) => {
    if (authRequired && !isAuthenticated) {
      navigate(ROUTES.PUBLIC.generateFullPath('LOGIN'));
    } else {
      state
        ? navigate(
            {
              pathname: path,
              search: generateSearchParams({ tab: state }),
            },
            {
              state,
            },
          )
        : navigate(path);
    }
    onClose();
  };
  return (
    <Popover isOpen={isOpen} size={{ base: 'xs', md: 'md' }}>
      <PopoverTrigger>
        <IconButton
          rounded={'full'}
          backgroundColor={'transparent'}
          aria-label="Mega menu"
          onClick={onToggle}
          _hover={{
            bg: !isVisible ? 'gray.500' : isDarkTheme ? 'gray.500' : 'gray.200',
          }}
          icon={
            !isVisible ? (
              <MegaMenuIcon width={'16'} height={'16'} />
            ) : isDarkTheme ? (
              <MegaMenuIcon width={'16'} height={'16'} />
            ) : (
              <MegaMenuGrey width={'16'} height={'16'} />
            )
          }
        />
      </PopoverTrigger>
      <PopoverContent width={{ base: '300px', md: '600px' }}>
        <PopoverArrow />
        <PopoverCloseButton onClick={onClose} />
        <PopoverBody p={6}>
          <VStack alignItems={'start'} width={'100%'} gap={4}>
            <Text fontWeight={'bold'} fontSize={'lg'}>
              Explore More
            </Text>
            <SimpleGrid
              columns={{ md: 2 }}
              width={'100%'}
              rowGap={2}
              columnGap={10}
            >
              {megaMenuItem.map(
                ({ icon, title, path, state, authRequired }) => (
                  <HStack
                    key={title}
                    py={2}
                    borderBottomWidth={1}
                    cursor={'pointer'}
                    onClick={() => onLinkClick({ path, state, authRequired })}
                  >
                    <Box width={5}>{icon}</Box>
                    <Text fontSize={'sm'}>{title}</Text>
                  </HStack>
                ),
              )}
            </SimpleGrid>
          </VStack>
        </PopoverBody>
      </PopoverContent>
    </Popover>
  );
};
