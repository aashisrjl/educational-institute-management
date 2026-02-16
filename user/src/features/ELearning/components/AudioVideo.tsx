import {
  Box,
  CloseButton,
  Flex,
  HStack,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Text,
  VStack,
} from '@chakra-ui/react';
import { PlayCircleOutlined, Search, Volume } from '@eduPlatform/assets/svg';
import FormControl from '@eduPlatform/components/Elements/Form/FormControl';
import { SectionHead } from '@eduPlatform/components/Elements/Heading/SectionHead';
import { colors } from '@eduPlatform/theme';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { AudioVideoType } from '../types';
import { MediaPlayer } from './MediaPlayer';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { Link } from 'react-router-dom';
import { useGenerateState } from '../hooks/customHooks/useGenerateState';

export const AudioVideo = ({
  audioVideo,
}: {
  audioVideo: {
    audio_video: AudioVideoType[];
    audio: AudioVideoType[];
    video: AudioVideoType[];
  };
}) => {
  const siteHeaderContent = {
    header: 'AUDIO AND VIDEO',
    title: 'Discover our Featured Institutions',
    description:
      'Discover the most Popular Colleges, Universities, and Schools for Your Future Success',
  };

  const tabs = [
    { title: 'All', props: audioVideo?.audio_video },
    { title: 'Audio', props: audioVideo?.audio },
    { title: 'Video', props: audioVideo?.video },
  ];

  const [currentSelected, setCurrentSelected] = useState(0);
  const [currentType, setCurrentType] = useState(0);

  const searchFormMethods = useForm();
  const state = useGenerateState();
  return (
    <VStack width={'100%'} gap={6}>
      <SectionHead
        caption={siteHeaderContent.description}
        title={siteHeaderContent.title}
        header={siteHeaderContent.header}
      />
      <HStack
        flexDirection={{ base: 'column', lg: 'row' }}
        width={'100%'}
        alignItems={'start'}
        gap={{ base: 4, lg: 20 }}
      >
        <MediaPlayer
          file={tabs[currentType]?.props[currentSelected]?.file}
          url={tabs[currentType]?.props[currentSelected]?.url}
          type={tabs[currentType]?.props[currentSelected]?.type}
        />
        <VStack flex={{ lg: '30%' }} width={'100%'} alignItems={'start'}>
          <Tabs
            variant={'unstyled'}
            display={'flex'}
            flexDirection={'column'}
            width={'100%'}
            onChange={(index) => {
              setCurrentType(index);
              setCurrentSelected(0);
            }}
          >
            <TabList display={'flex'} gap={2}>
              {tabs.map(({ title }) => (
                <Tab
                  key={title}
                  rounded={'md'}
                  bg={'white'}
                  fontWeight={500}
                  _selected={{ color: 'white', bg: 'primary.500' }}
                >
                  {title}
                </Tab>
              ))}
            </TabList>
            <TabPanels>
              {tabs.map(({ props, title }) => (
                <TabPanel px={0} key={title}>
                  <VStack alignItems={'start'} width={'100%'} gap={4}>
                    <Text fontSize={'sm'}>
                      Lorem ipsum dolor sit amet consectetur. Neque augue eget
                      dictum eu etiam risus est
                    </Text>
                    <FormControl
                      inputControl="input"
                      control={searchFormMethods.control}
                      name="name"
                      hasBorder
                      background={'white'}
                      borderColor={'gray.300'}
                      leftElement={<Search />}
                      placeholder="Search ..."
                      rightElement={
                        <CloseButton
                          position={'absolute'}
                          zIndex={10}
                          right={0}
                          height={'100%'}
                        />
                      }
                    />
                    {props
                      .slice(0, 4)
                      .map(({ id, type, title: audioVideotitle }, index) => (
                        <Box
                          cursor={'pointer'}
                          onClick={() => setCurrentSelected(index)}
                          p={4}
                          rounded={'md'}
                          display={'flex'}
                          gap={2}
                          key={id}
                          width={'100%'}
                          alignItems={'center'}
                          shadow={`0px 12px 24px -4px ${colors.cardShadowColor}`}
                          bg={
                            currentSelected === index ? 'primary.500' : 'white'
                          }
                          color={
                            currentSelected === index ? 'white' : 'gray.600'
                          }
                        >
                          {type === 'audio' ? (
                            <Volume
                              color={
                                currentSelected === index
                                  ? 'white'
                                  : colors.gray[600]
                              }
                            />
                          ) : (
                            <PlayCircleOutlined
                              color={
                                currentSelected === index
                                  ? 'white'
                                  : colors.gray[600]
                              }
                            />
                          )}
                          <Text>{audioVideotitle}</Text>
                        </Box>
                      ))}
                  </VStack>
                </TabPanel>
              ))}
            </TabPanels>
          </Tabs>
        </VStack>
      </HStack>

      <Flex
        as={Link}
        textDecoration={'underline'}
        justifyContent={'center'}
        mt={4}
        fontSize={'sm'}
        color={'primaryColor'}
        to={ROUTES.PROTECTED.generateFullPath('AUDIO_AND_VIDEO')}
        state={{ ...state, artifactsType: tabs[currentType]?.title }}
      >
        View All
      </Flex>
    </VStack>
  );
};
