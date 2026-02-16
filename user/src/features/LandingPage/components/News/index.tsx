import {
  Box,
  Button,
  Flex,
  HStack,
  Text,
  VStack,
  useBreakpointValue,
} from '@chakra-ui/react';
import { RoundedCards } from '@eduPlatform/components/Elements/Cards/RoundedCards';
import { SectionHeading } from '@eduPlatform/components/Elements/Heading/SectionHeading';
import { upcommingNews } from '../../constants';
import { Clock } from '@eduPlatform/assets/svg';

const badge = 'Find out';
const title = 'Upcoming News';
const subtitle =
  'Save the Date: Explore Our Calendar of Exciting Upcoming Events!';
export const UpcommingNews = () => {
  const totalNewsCount = useBreakpointValue({ base: 1, md: 2, lg: 3 }) || 0;
  const newsData = upcommingNews.filter((_, index) => index < totalNewsCount);
  return (
    <VStack
      px={{ base: 10, sm: 20, md: 32, lg: 28, xl: 32, '2xl': 56 }}
      gap={8}
      py={'90px'}
      width={'100%'}
    >
      <SectionHeading title={title} subtitle={subtitle} badge={badge} />
      <Flex
        justifyContent={{ base: 'center', '2xl': 'space-between' }}
        gap={6}
        width={'100%'}
      >
        {newsData?.map(({ bannerImage, title, description, date }, index) => (
          <RoundedCards
            key={index}
            isFullRounded={true}
            bannerImageHeight={'200px'}
            width={{
              base: '100%',
              sm: '400px',
              md: '250px',
              lg: '250px',
              xl: '300px',
              '2xl': '330px',
            }}
            bannerImage={bannerImage}
            path="/"
          >
            <Box display={'flex'} gap={2} flexDirection={'column'}>
              <HStack>
                <Clock />
                <Text color={'secondaryColor'} fontSize={'sm'} fontWeight={500}>
                  {date}
                </Text>
              </HStack>
              <Text color={'gray.700'} fontWeight={800}>
                {title}
              </Text>
              <Text textStyle={'cardContent'}>{description}</Text>
            </Box>
          </RoundedCards>
        ))}
      </Flex>
      <Button size={'lg'} variant={'outline'}>
        Show More
      </Button>
    </VStack>
  );
};
