import { Spinner, Text, VStack } from '@chakra-ui/react';
import { AppLayout } from '@eduPlatform/components/Elements/Layout/AppLayout';
import { NotFound } from '@eduPlatform/components/ErrorPage';
import { useParams } from 'react-router-dom';
import { CourseByCateogry } from '../components/CourseByCategory';
import { useCourseListQuery } from '../hooks/query/useCourseList';
import { InstitutionParamsType } from '../types';

export const InstitutionCourses = () => {
  const { slug, entity_type } = useParams<InstitutionParamsType>();

  const { data: courseList, isLoading } = useCourseListQuery(
    slug ?? '',
    entity_type ?? '',
  );
  return (
    <AppLayout breadcrumb={['COURSES']}>
      <VStack width={'100%'} alignItems={'start'}>
        <Text fontSize={'xl'} fontWeight={800}>
          Courses and Fees
        </Text>

        {isLoading ? (
          <Spinner alignSelf={'center'} />
        ) : !courseList?.length ? (
          <NotFound message="No courses data available" />
        ) : (
          <CourseByCateogry
            courseFees={courseList ?? []}
            isNotExpandable={true}
          />
        )}
      </VStack>
    </AppLayout>
  );
};
