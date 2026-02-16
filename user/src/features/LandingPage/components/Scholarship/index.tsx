import { Button, Flex, SimpleGrid, Text, VStack } from '@chakra-ui/react';
import { ScholarshipStats } from './Stats';

const scholarship = {
  title: 'Scholarship Crafting Future',
  description:
    'By investing in the education of talented and ambitious individuals, scholarships not only alleviate the financial burden of pursuing higher education but also foster a culture of excellence and innovation.',
};

const scholarshipStats = [
  { title: 'Exam Topper', value: '40%' },
  { title: 'Janajati', value: '40%' },
  { title: 'Female', value: '40%' },
  { title: 'Saral Scholar', value: '60%' },
];

export const ScholarShip = () => {
  return (
    <Flex
      mx={{ base: 10, sm: 20, md: 32, lg: 28, xl: 32, '2xl': 56 }}
      px={{ base: 8, md: 20 }}
      py={24}
      background={'gray.50'}
      borderRadius={'2xl'}
      gap={5}
      justifyContent={{ base: 'center', lg: 'space-between' }}
      flexWrap={'wrap'}
    >
      <VStack
        alignItems={{ base: 'center', lg: 'start' }}
        width={{ base: '100%', lg: '50%' }}
        gap={5}
      >
        <Text
          textStyle={'sectionHeading'}
          textAlign={{ base: 'center', lg: 'start' }}
        >
          {scholarship.title}
        </Text>
        <Text
          textStyle={'cardContent'}
          textAlign={{ base: 'center', lg: 'start' }}
        >
          {scholarship.description}
        </Text>
        <Button>Apply Scholarship</Button>
      </VStack>
      <SimpleGrid columns={2} gap={'1px'} background={'gray.200'}>
        {scholarshipStats.map(({ title, value }, index) => (
          <ScholarshipStats title={title} value={value} key={index} />
        ))}
      </SimpleGrid>
    </Flex>
  );
};
