import { VStack } from '@chakra-ui/react';
import { College, Note, Read } from '@eduPlatform/assets/svg';
import { LandingPageBanner } from '../components/Banner';
import { Counters } from '../components/Counters';
import { LandingExams } from '../components/Exams';
import { Explore } from '../components/Explore';
import { Institution } from '../components/Institution';
import { WebsiteSection } from '../components/Website';
import { Courses } from '../components/Courses';

const countersData = [
  {
    stats: '500K+',
    title: 'Students online everyday',
    icon: <Read />,
  },
  {
    stats: '200K+',
    title: 'Students studying everyday',
    icon: <Note />,
  },
  {
    stats: '10K+',
    title: 'Students registering everyday',
    icon: <College />,
  },
];

const heading = {
  education: {
    badge: 'Education',
    title: 'Explore Top Educational Institutions',
    subtitle:
      'Discover the Best Colleges, Universities, and Schools for Your Future Success',
  },
  institution: {
    badge: 'Top institutions',
    title: 'Explore Top Educational Institutions',
    subtitle:
      'Discover the Best Colleges, Universities, and Schools for Your Future Success',
  },
};

export const LandingPage = () => {
  return (
    <VStack maxW={'100%'} gap={0}>
      <LandingExams />
      <LandingPageBanner />
      <WebsiteSection />
      <Institution
        heading={heading.institution}
        width={{
          base: '100%',
          sm: '400px',
          md: '250px',
          lg: '300px',
          xl: '300px',
          '2xl': '330px',
        }}
        isFeatured={true}
        totalCount={5}
      />
      <Explore />
      <Counters countersData={countersData} />
      <Courses />
    </VStack>
  );
};
