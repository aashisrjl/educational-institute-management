import { Box, Button, HStack, Text, VStack } from '@chakra-ui/react';
import { Award } from '@eduPlatform/assets/svg';

const badges = [
  {
    title: 'Learn from the Best 1',
    description:
      'Our commitment: expert faculty, innovative teaching, top facilities. Diverse programs empower students to excel.',
    bg: 'success.50',
    iconBg: 'success.500',
  },
  {
    title: 'Learn from the Best 2',
    description:
      'Our commitment: expert faculty, innovative teaching, top facilities. Diverse programs empower students to excel.',
    bg: 'yellowLight',
    iconBg: 'yellowColor',
  },
  {
    title: 'Learn from the Best 3',
    description:
      'Our commitment: expert faculty, innovative teaching, top facilities. Diverse programs empower students to excel.',
    bg: 'pinkLight',
    iconBg: 'pinkColor',
  },
  {
    title: 'Learn from the Best 4',
    description:
      'Our commitment: expert faculty, innovative teaching, top facilities. Diverse programs empower students to excel.',
    bg: 'purpleLight',
    iconBg: 'purpleColor',
  },
];

export const Insights = () => {
  const insights = {
    header: 'E - LEARNING',
    title: 'From Classroom to Screen, E - Learning is the Key to Success.',
    description:
      'E-Learning, or electronic learning, refers to the use of digital resources and technologies to deliver educational content and facilitate learning outside of traditional classroom settings. It encompasses a wide range of learning experiences, from online courses and tutorials to virtual classrooms and interactive educational platforms.',
  };
  const columns = [badges.slice(0, 2), badges.slice(2, 4)];
  return (
    <VStack>
      <HStack
        justifyContent={'space-between'}
        flexDirection={{ base: 'column', xl: 'row' }}
        gap={10}
      >
        <VStack alignItems={'start'} gap={4} flex={'60%'}>
          <VStack alignItems={'start'}>
            <Text textTransform={'uppercase'} textStyle={'sectionBadge'}>
              {insights.header}
            </Text>
            <Text textStyle={'sectionHeading'} wordBreak={'break-word'}>
              {insights.title}
            </Text>
          </VStack>
          <Text fontSize={'sm'}>{insights.description}</Text>
          <Button variant={'primary'}>Explore Live Classes</Button>
        </VStack>
        <HStack gap={6} alignItems={'start'} flex={'40%'}>
          {columns.map((column, index) => (
            <VStack key={index} pt={index % 2 !== 0 ? 8 : 0} gap={6}>
              {column.map((item, index) => (
                <VStack
                  rounded={'md'}
                  gap={3}
                  key={index}
                  bg={item.bg}
                  alignItems={'start'}
                  p={6}
                  h={72}
                >
                  <Box p={4} bg={item.iconBg} rounded={'md'}>
                    <Award />
                  </Box>
                  <Text fontWeight={'bold'}>{item.title}</Text>
                  <Text fontSize={'sm'} noOfLines={{ base: 4, lg: 2, xl: 4 }}>
                    {item.description}
                  </Text>
                </VStack>
              ))}
            </VStack>
          ))}
        </HStack>
      </HStack>
    </VStack>
  );
};
