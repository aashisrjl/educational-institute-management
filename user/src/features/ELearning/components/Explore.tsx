import { Button, HStack, VStack } from '@chakra-ui/react';
import { SectionHeading } from '@eduPlatform/components/Elements/Heading/SectionHeading';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { generateSearchParams } from '@eduPlatform/utility/generateSearchParams';
import { useNavigate } from 'react-router-dom';

const siteHeaderContent = {
  title: 'Explore Top Questions, Answers and Solutions',
  badge: 'Exam',
  subtitle:
    'Find the suitable funding for your education and try our mock test preperation ',
};
const cardContent = [
  {
    buttonText: 'Find out Exam',
    variant: 'primary',
    link: 'live-exam',
  },
  {
    buttonText: 'Find out Test',
    variant: 'outline',
    link: 'mock-exam',
  },
];
export const Explore = () => {
  const navigate = useNavigate();
  return (
    <VStack
      width={'100%'}
      gap={6}
      bg={'primary.50'}
      px={5}
      py={{ base: 8, lg: 20 }}
      rounded={'md'}
    >
      <SectionHeading
        title={siteHeaderContent?.title}
        badge={siteHeaderContent?.badge}
        subtitle={siteHeaderContent?.subtitle}
      />
      <HStack
        gap={5}
        width={'100%'}
        flexWrap={'wrap'}
        justifyContent={'center'}
      >
        {cardContent.map(({ buttonText, link, variant }) => (
          <Button
            key={buttonText + link}
            variant={variant}
            onClick={() =>
              navigate(
                {
                  pathname: ROUTES.PROTECTED.generateFullPath('PROFILE'),
                  search: generateSearchParams({
                    tab: link === 'live-exam' ? 'LIVE_EXAM' : 'MOCK_EXAM',
                  }),
                },
                { state: ROUTES.PROTECTED.generateFullPath('E_LEARNING') },
              )
            }
          >
            {buttonText}
          </Button>
        ))}
      </HStack>
    </VStack>
  );
};
