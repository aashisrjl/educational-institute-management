import {
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Text,
  VStack,
} from '@chakra-ui/react';
import { ScrollToTop } from '@eduPlatform/components/Elements/ScrollToTop';
import { ProfileTabs } from '@eduPlatform/enum';
import { colors } from '@eduPlatform/theme';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { ExamResultList } from './ExamResult';
import { LiveExamList } from './LiveExamList';
import { MockExamList } from './MockExamList';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { generateSearchParams } from '@eduPlatform/utility/generateSearchParams';
import { ProfileTabsData } from '../constants';

export const ExamSection = () => {
  const [search] = useSearchParams();
  const tabValue = search.get('tab') as keyof typeof ProfileTabs;
  const state = useLocation().state;
  const navigate = useNavigate();

  return (
    <VStack
      alignItems={'start'}
      width={'100%'}
      flex={'50%'}
      boxShadow={`4px 2px 28px 0px ${colors.cardShadowColor}`}
      borderRadius={'20px'}
      px={{ base: 2, sm: 6 }}
      py={6}
      height={'100%'}
      key={tabValue}
      id={state}
    >
      <ScrollToTop toPosition={state} />
      <Tabs
        width={'100%'}
        isLazy
        onChange={(index) =>
          navigate({
            pathname: ROUTES.PROTECTED.generateFullPath('PROFILE'),
            search: generateSearchParams({
              tab: ProfileTabsData[index as keyof typeof ProfileTabsData],
            }),
          })
        }
        defaultIndex={tabValue ? Number(ProfileTabs[tabValue]) : 0}
      >
        <TabList gap={2} fontSize={{ base: 'sm', md: 'md' }} color={'gray.500'}>
          <Tab
            px={{ base: 2, md: 4 }}
            _selected={{
              color: 'gray.600',
              fontWeight: 700,
              borderBottomColor: 'primary.500',
            }}
          >
            <Text display={{ md: 'none' }}>Online</Text>
            <Text display={{ base: 'none', md: 'block' }}>Online Exam</Text>
          </Tab>
          <Tab
            px={{ base: 2, md: 4 }}
            _selected={{
              color: 'gray.600',
              fontWeight: 700,
              borderBottomColor: 'primary.500',
            }}
          >
            <Text display={{ md: 'none' }}>Physical</Text>
            <Text display={{ base: 'none', md: 'block' }}>Physical Exam</Text>
          </Tab>
          <Tab
            px={{ base: 2, md: 4 }}
            _selected={{
              color: 'gray.600',
              fontWeight: 700,
              borderBottomColor: 'primary.500',
            }}
          >
            <Text display={{ md: 'none' }}>Mock</Text>
            <Text display={{ base: 'none', md: 'block' }}>Mock Test</Text>
          </Tab>
          <Tab
            px={{ base: 2, md: 4 }}
            _selected={{
              color: 'gray.600',
              fontWeight: 700,
              borderBottomColor: 'primary.500',
            }}
          >
            Results
          </Tab>
        </TabList>

        <TabPanels
          maxH={'750px'}
          overflowY={'auto'}
          css={{
            '&::-webkit-scrollbar': {
              width: '8px',
            },
            '&::-webkit-scrollbar-track': {
              backgroundColor: '#EDF2F7',
            },
            '&::-webkit-scrollbar-thumb': {
              backgroundColor: '#A0AEC0',
              borderRadius: '4px',
            },
            '&::-webkit-scrollbar-thumb:hover': {
              backgroundColor: '#A0AEC0',
            },
          }}
        >
          <TabPanel>
            <LiveExamList type="on" />
          </TabPanel>
          <TabPanel>
            <LiveExamList type="ph" />
          </TabPanel>
          <TabPanel as={VStack}>
            <MockExamList />
          </TabPanel>
          <TabPanel gap={6} as={VStack}>
            <ExamResultList />
          </TabPanel>
        </TabPanels>
      </Tabs>
    </VStack>
  );
};
