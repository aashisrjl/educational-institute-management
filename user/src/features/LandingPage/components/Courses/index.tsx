import { Button, Flex, Spinner, VStack } from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';
import { useCourseList } from '../../hooks/query/useCourse';
import { CoursesCard } from './CourseCard';
import { NotFound } from '@eduPlatform/components/ErrorPage';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { SectionHeading } from '@eduPlatform/components/Elements/Heading/SectionHeading';

const heading = {
  badge: 'Top Courses',
  title: 'Explore Top Educational Courses',
  subtitle: 'Discover the Best Courses for Your Future Success',
};

export const Courses = () => {
  const { data: courseList, isLoading } = useCourseList();

  const navigate = useNavigate();
  return (
    <VStack
      gap={8}
      width={'100%'}
      px={{ base: 10, sm: 18, md: 32, lg: 28, xl: 32, '2xl': 56 }}
      py={'90px'}
    >
      <SectionHeading
        badge={heading.badge}
        title={heading.title}
        subtitle={heading.subtitle}
      />
      <Flex
        justifyContent={'center'}
        width={'100%'}
        gap={{ base: 2, md: 3, xl: 10 }}
        flexWrap={'wrap'}
      >
        {isLoading ? (
          <Spinner />
        ) : !courseList?.length ? (
          <NotFound />
        ) : (
          courseList.map((course) => <CoursesCard course={course} />)
        )}
      </Flex>

      <Button
        size={'lg'}
        variant={'outline'}
        onClick={() => navigate(ROUTES.INSTITUTION.COURSE_LIST)}
      >
        Show More
      </Button>
    </VStack>
  );
};
