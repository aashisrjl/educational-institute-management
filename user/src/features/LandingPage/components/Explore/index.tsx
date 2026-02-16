import { Box, HStack, Image, VStack } from '@chakra-ui/react';
import { LandingForumIcon, ScholarshipIcon } from '@eduPlatform/assets/images';
import { SectionHeading } from '@eduPlatform/components/Elements/Heading/SectionHeading';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { ExploreCards } from './ExploreCards';

const title = 'Looking for something else?';
const badge = 'Explore';
const subtitle =
  'Find the suitable funding for your education and try our mock test preperation ';

const cardContent = [
  {
    icon: (
      <Box pr={5} py={0} width={36}>
        <Image src={ScholarshipIcon} />
      </Box>
    ),
    title: 'Fuel Your Ambition with Every Answer: Live Exams in Motion.',
    subtitle:
      'Invest in your future today and let us help you achieve your academic goals.',
    buttonText: 'Find out Exam',
    link: 'live-exam',
    path: ROUTES.PROTECTED.generateFullPath('PROFILE'),
  },
  {
    icon: (
      <Box pr={5} py={0} width={36}>
        <Image src={LandingForumIcon} />
      </Box>
    ),
    title: 'Welcome to the Forums!',
    subtitle:
      'Join discussions, ask questions, and share tips with the community. Connect, learn, and grow together!',
    buttonText: 'Forums',
    path: ROUTES.PROTECTED.generateFullPath('FORUMS'),
  },
];
export const Explore = () => {
  return (
    <VStack
      px={{ base: 10, sm: 20, md: 32, lg: 28, xl: 32, '2xl': 56 }}
      pt={7}
      pb={'90px'}
      width={'100%'}
      gap={8}
    >
      <SectionHeading title={title} badge={badge} subtitle={subtitle} />
      <HStack
        gap={5}
        width={'100%'}
        flexDirection={{ base: 'column', xl: 'row' }}
      >
        {cardContent.map(
          ({ icon, title, subtitle, buttonText, link, path }) => (
            <ExploreCards
              key={icon + title + subtitle}
              title={title}
              icon={icon}
              subtitle={subtitle}
              buttonText={buttonText}
              link={link}
              path={path}
            />
          ),
        )}
      </HStack>
    </VStack>
  );
};
