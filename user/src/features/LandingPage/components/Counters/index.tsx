import { HStack, Text, VStack } from '@chakra-ui/react';
import { CountersCard } from './Cards';
import { Badge } from './Badge';

const counters = {
  badge: 'Counters',
  title: 'Strength in Numbers',
  description:
    'Experience a vibrant community at OurPlatform. Collaborate, learn, and grow with our dynamic user base. Whether your are studying, preparing for exams, or exploring hobbies, find support and friendship. Together, we sfoster success and learning opportunities. Join OurPlatform today.',
};

export const Counters = ({ countersData }: CountersProp) => {
  return (
    <HStack
      bg={'lightBlue'}
      width={'100%'}
      py={14}
      px={{ base: 10, sm: 20, md: 32, lg: 36, xl: 44, '2xl': 56 }}
      gap={{ base: 6, lg: 20, xl: 24 }}
      flexDirection={{ base: 'column', lg: 'row' }}
    >
      <VStack
        alignItems={'start'}
        gap={{ base: 6, xl: 12 }}
        flex={{ lg: '55%', xl: '65%' }}
      >
        <VStack alignItems={'start'}>
          <Text textStyle={'sectionBadge'}>{counters.badge}</Text>
          <Text textStyle={'sectionHeading'}>{counters.title}</Text>
          <Text textStyle={'cardContent'}>{counters.description}</Text>
        </VStack>
        <Badge />
      </VStack>
      <VStack
        flexShrink={0}
        flex={{ lg: '45%', xl: '35%' }}
        width={'100%'}
        gap={{ base: 5, '2xl': 6 }}
      >
        {countersData?.map(({ stats, title, icon }, index) => (
          <CountersCard stats={stats} title={title} icon={icon} key={index} />
        ))}
      </VStack>
    </HStack>
  );
};

interface CountersProp {
  countersData: CounterData[];
}

interface CounterData {
  stats: string;
  title: string;
  icon: React.ReactNode;
}
