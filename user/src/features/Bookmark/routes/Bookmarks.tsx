import {
  CloseButton,
  Flex,
  HStack,
  Spinner,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Text,
  VStack,
} from '@chakra-ui/react';
import { AppLayout } from '@eduPlatform/components/Elements/Layout/AppLayout';
import { useState } from 'react';
import { InstitutionBookmark } from '../components/InstitutionBookmark';
import { QuestionBookmark } from '../components/QuestionBookmark';
import { tabs } from '../constants';
import FormControl from '@eduPlatform/components/Elements/Form/FormControl';
import { useBookmarkSearchForm } from '../hooks/form/useBookmarkSearchForm';
import { Search } from '@eduPlatform/assets/svg';
import { useDebounce } from 'react-use';
import { useAddSearchParams } from '@eduPlatform/hooks/useAddSearchParams';
import { ArtifactsBookmark } from '../components/ArtifactsBookmark';

export const Bookmarks = () => {
  const [currentTab, setCurrentTab] = useState<string>(tabs[0]);
  const { searchBookmarkMethods } = useBookmarkSearchForm();
  const { addSearchParams, deleteSearchParams } = useAddSearchParams();
  const [loading, setLoading] = useState(false);
  const [,] = useDebounce(
    () => {
      addSearchParams({
        name: searchBookmarkMethods.watch('name'),
      });
      setLoading(false);
    },
    500,
    [searchBookmarkMethods.watch('name')],
  );

  return (
    <AppLayout breadcrumb={['PROFILE', 'BOOKMARK']}>
      <VStack gap={14} width={'100%'} alignItems={'start'}>
        <Text fontSize={'xl'} fontWeight={800}>
          Bookmarks
        </Text>
        <VStack width={'100%'} alignItems={'start'} gap={4}>
          <HStack
            width={'100%'}
            justifyContent={{ md: 'space-between' }}
            alignItems={{ base: 'start', md: 'center' }}
            flexDirection={{ base: 'column', md: 'row' }}
          >
            <Text
              textTransform={'capitalize'}
              fontWeight={700}
              fontSize={'lg'}
            >{`${currentTab} Bookmark`}</Text>
            <Flex
              width={{ base: '100%', md: '30%' }}
              as={'form'}
              onChange={() => setLoading(true)}
              position={'relative'}
            >
              {!!searchBookmarkMethods.watch('name') && (
                <CloseButton
                  position={'absolute'}
                  zIndex={10}
                  right={0}
                  height={'100%'}
                  onClick={() => {
                    searchBookmarkMethods.reset({
                      name: '',
                    });
                    deleteSearchParams('name');
                  }}
                />
              )}

              <FormControl
                control={searchBookmarkMethods.control}
                inputControl="input"
                name="name"
                hasBorder
                placeholder="Search bookmarks"
                leftElement={<Search />}
              />
            </Flex>
          </HStack>
          <Tabs
            display={'flex'}
            width={'100%'}
            flexDirection={'column'}
            alignItems={'stretch'}
            isLazy
            onChange={(index) =>
              setCurrentTab(tabs[index as keyof typeof tabs])
            }
          >
            <TabList
              display={'flex'}
              width={'100%'}
              justifyContent={'space-between'}
              borderBottomWidth={0}
              overflowX={'scroll'}
              css={{
                '&::-webkit-scrollbar': {
                  width: '0px',
                  height: '0px',
                },
              }}
            >
              {Object.values(tabs).map((value) => (
                <Tab
                  maxW={'100%'}
                  fontSize={'md'}
                  fontWeight={500}
                  color={'gray.500'}
                  borderBottomWidth={3}
                  textTransform={'capitalize'}
                  _selected={{
                    borderColor: 'primaryColor',
                    color: 'gray.700',
                    fontWeight: 800,
                  }}
                  key={value}
                >
                  {value}
                </Tab>
              ))}
              <Tab
                maxW={'100%'}
                fontSize={'md'}
                fontWeight={500}
                color={'gray.500'}
                borderBottomWidth={3}
                textTransform={'capitalize'}
                _selected={{
                  borderColor: 'primaryColor',
                  color: 'gray.700',
                  fontWeight: 800,
                }}
              >
                Watch Later
              </Tab>
            </TabList>
            <TabPanels>
              {Object.keys(tabs).map((key) => (
                <TabPanel
                  key={key}
                  display={'flex'}
                  width={'100%'}
                  px={0}
                  justifyContent={'center'}
                >
                  {/* Tab with index 3 contains the QuestionBookmark component */}
                  {loading ? (
                    <Spinner />
                  ) : currentTab !== tabs[3] ? (
                    <InstitutionBookmark entityType={currentTab} />
                  ) : (
                    <QuestionBookmark />
                  )}
                </TabPanel>
              ))}
              <TabPanel
                display={'flex'}
                width={'100%'}
                px={0}
                justifyContent={'center'}
              >
                {loading ? <Spinner /> : <ArtifactsBookmark />}
              </TabPanel>
            </TabPanels>
          </Tabs>
        </VStack>
      </VStack>
    </AppLayout>
  );
};
