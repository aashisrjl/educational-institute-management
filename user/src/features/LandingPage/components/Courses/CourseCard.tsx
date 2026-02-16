import { Box, Text, VStack } from '@chakra-ui/react';
import { AffiliationIcon } from '@eduPlatform/assets/svg/AffiliationIcon';
import { LearnMoreButton } from '@eduPlatform/components/Elements/Button/More';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { colors } from '@eduPlatform/theme';
import { generatePath, useNavigate } from 'react-router-dom';
import { CourseResponse } from '../../types';

export const CoursesCard = ({ course }: { course: CourseResponse }) => {
  const navigate = useNavigate();

  const onClickFunction = async () => {
    navigate(generatePath(ROUTES.INSTITUTION.COURSE, { slug: course?.slug }));
  };
  return (
    <Box
      display={'flex'}
      flexDirection={'column'}
      borderRadius={'md'}
      shadow={`0px 6px 32px 0px ${colors.cardShadowColor}`}
      width={{
        base: '100%',
        sm: '400px',
        md: '250px',
        lg: '300px',
        xl: '300px',
        '2xl': '330px',
      }}
      background={'white'}
      cursor={'pointer'}
      onClick={onClickFunction}
    >
      <VStack
        p={6}
        gap={2}
        alignItems={'start'}
        justifyContent={'space-between'}
        height={'full'}
      >
        <Box display={'flex'} width={'100%'}>
          <VStack alignItems={'start'} width={'100%'} textStyle={'cardContent'}>
            <VStack alignItems={'start'}>
              <Text fontWeight={800} fontSize={'lg'} color={'gray.700'}>
                {course?.name}
              </Text>
              <Box display={'flex'} gap={2} fontSize={'sm'}>
                <AffiliationIcon />
                <Text>{course?.university_name}</Text>
              </Box>
              <Text noOfLines={2} fontWeight={500}>
                {course?.description}
              </Text>
            </VStack>
          </VStack>
        </Box>
        <Box alignSelf={'end'}>
          <LearnMoreButton title="Learn More" />
        </Box>
      </VStack>
    </Box>
  );
};
