import { Box, SimpleGrid, Text, VStack } from '@chakra-ui/react';
import {
  BookRounded,
  ComputerRounded,
  EducationRounded,
  SupportRounded,
} from '@eduPlatform/assets/svg';
import { SectionHeading } from '@eduPlatform/components/Elements/Heading/SectionHeading';

const heading = {
  badge: 'Our website',
  title: 'Explore Top Educational Institutions',
  subtitle:
    'Discover the Best Colleges, Universities, and Schools for Your Future Success',
};

const cardData = [
  {
    icon: <EducationRounded />,
    title: 'Quality Education',
    description:
      'Top-quality education for academic and professional success. Comprehensive courses, self-assessment, simulated exams ensure thorough prep. Our tools make success achievable.',
  },
  {
    icon: <BookRounded />,
    title: 'Study Materials',
    description:
      'We provide university faculty study materials: textbooks, videos, notes, past exam questions, and answers, empowering students to enhance their knowledge independently and excel in tests.',
  },
  {
    icon: <SupportRounded />,
    title: 'Dedicated Support',
    description:
      'Dedicated to your success, we offer interactive Q&A sessions and expert guidance outside the classroom.',
  },
  {
    icon: <ComputerRounded />,
    title: 'QA Sessions',
    description:
      'Join our lively Q&A sessions to deepen understanding. Foster critical thinking, engage with instructors, and enrich your learning experience.',
  },
];

export const WebsiteSection = () => {
  return (
    <VStack
      px={{ base: 10, sm: 20, md: 32, lg: 28, xl: 32, '2xl': 56 }}
      width={'100%'}
      py={20}
      gap={10}
      background={'lightBlue'}
    >
      <SectionHeading
        badge={heading.badge}
        title={heading.title}
        subtitle={heading.subtitle}
      />
      <SimpleGrid
        columns={{ base: 1, md: 2, xl: 4 }}
        justifyContent={'center'}
        width={'100%'}
        gap={7}
        alignItems={'center'}
      >
        {cardData.map(({ icon, title, description }, index) => (
          <Box
            display={'flex'}
            flexDirection={'column'}
            alignItems={'center'}
            background={'white'}
            p={6}
            key={index}
            gap={4}
            borderRadius={'lg'}
            width={{ base: '100%', sm: '400px', md: 'unset' }}
            justifySelf={'center'}
            height={'100%'}
          >
            <Box>{icon}</Box>
            <Text fontSize={'lg'} fontWeight={500} color={'gray.700'}>
              {title}
            </Text>
            <Text textStyle={'cardContent'} textAlign={'center'}>
              {description}
            </Text>
          </Box>
        ))}
      </SimpleGrid>
    </VStack>
  );
};
