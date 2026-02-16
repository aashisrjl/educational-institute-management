import {
  Badge,
  Box,
  Button,
  Card,
  CardBody,
  CardHeader,
  Flex,
  HStack,
  Image,
  SimpleGrid,
  Text,
  VStack,
} from '@chakra-ui/react';
import { Clock, Radar } from '@eduPlatform/assets/svg';
import { NotificationBing } from '@eduPlatform/assets/svg/NotificationBing';
import { SectionHead } from '@eduPlatform/components/Elements/Heading/SectionHead';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { colors } from '@eduPlatform/theme';
import { Link } from 'react-router-dom';
import { useGenerateState } from '../hooks/customHooks/useGenerateState';
import { LiveClassesType, SiteHeaderContentType } from '../types';
import { HeroBanner } from '@eduPlatform/assets/images';

export const LiveClasses = ({
  liveClasses,
  hideHeader,
  isSearchHidden,
  isNotExpandable,
  siteHeaderContent,
}: {
  liveClasses: LiveClassesType[];
  hideHeader?: boolean;
  isSearchHidden?: boolean;
  isNotExpandable?: boolean;
  siteHeaderContent?: SiteHeaderContentType;
}) => {
  const landingHeaderContent = {
    title: 'Keeping Everyone Updated',
    description:
      'Discover the most Popular Colleges, Universities, and Schools for Your Future Success',
  };
  const time = '10/04/2024';
  const state = useGenerateState();

  return (
    <Box width={'100%'}>
      {!hideHeader && (
        <SectionHead
          header={'LIVE CLASSES'}
          title={siteHeaderContent?.site_title ?? landingHeaderContent?.title}
          caption={
            siteHeaderContent?.site_content ?? landingHeaderContent?.description
          }
        />
      )}

      <SimpleGrid
        columns={
          !hideHeader || isSearchHidden
            ? { base: 1, md: 2, xl: 3 }
            : { base: 1, md: 2 }
        }
        gap={5}
        mt={8}
      >
        {liveClasses?.map(({ name, course_by, id, description }) => (
          <Card
            key={id}
            cursor={'pointer'}
            rounded={'md'}
            shadow={`0px 6px 32px 0px ${colors.cardShadowColor}`}
          >
            <CardHeader pb={0}>
              <Image src={HeroBanner} h={60} width={'100%'} rounded={'md'} />
            </CardHeader>
            <CardBody
              pt={4}
              display={'flex'}
              flexDirection={'column'}
              width={'100%'}
              gap={2}
              justifyContent={'space-between'}
            >
              <VStack width={'100%'} alignItems={'start'}>
                <Badge
                  display={'flex'}
                  alignItems={'center'}
                  py={1}
                  px={2}
                  bg={'error.50'}
                  gap={2}
                  width={'min-content'}
                  rounded={'md'}
                >
                  {time ? <Radar /> : <Clock color="#E53E3E" />}
                  <Text
                    textTransform={'capitalize'}
                    color={'error.500'}
                    fontSize={'sm'}
                    fontWeight={600}
                  >
                    {time ? 'Live Now' : `Starts at ${time}`}
                  </Text>
                </Badge>
                <HStack
                  flexWrap={'wrap'}
                  width={'100%'}
                  justifyContent={'space-between'}
                >
                  <Text
                    fontSize={'sm'}
                    fontWeight={'bold'}
                    wordBreak={'break-word'}
                  >
                    {name}
                  </Text>
                  <Text
                    fontWeight={500}
                    fontSize={'sm'}
                    wordBreak={'break-word'}
                    color={'secondaryColor'}
                  >
                    {course_by}
                  </Text>
                </HStack>
                <Text
                  fontWeight={500}
                  color={'gray.600'}
                  noOfLines={3}
                  fontSize={{ base: 'sm', '2xl': 'md' }}
                  textAlign={'justify'}
                  wordBreak={'break-word'}
                >
                  {description}
                </Text>
              </VStack>
              <HStack
                alignSelf={'end'}
                flexWrap={'wrap'}
                justifyContent={'center'}
                width={'100%'}
                gap={4}
              >
                <Button
                  leftIcon={<NotificationBing color="white" />}
                  flex={1}
                  px={4}
                >
                  {time ? 'Join Now' : 'Remind Me'}
                </Button>
                <Button
                  px={4}
                  flex={1}
                  variant={'outline'}
                  _hover={{ background: 'primary.200' }}
                  leftIcon={<NotificationBing />}
                >
                  Watch Later
                </Button>
              </HStack>
            </CardBody>
          </Card>
        ))}
      </SimpleGrid>
      {!isNotExpandable && liveClasses?.length > 2 && (
        <Flex
          as={Link}
          textDecoration={'underline'}
          justifyContent={'center'}
          mt={4}
          fontSize={'sm'}
          color={colors.primaryColor}
          to={ROUTES.PROTECTED.generateFullPath('LIVE_CLASSES')}
          state={state}
        >
          View All
        </Flex>
      )}
    </Box>
  );
};
