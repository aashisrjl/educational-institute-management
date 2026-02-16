import { BoxProps, Spinner } from '@chakra-ui/react';
import { AppLayout } from '@eduPlatform/components/Elements/Layout/AppLayout';
import { NormalSkeleton } from '@eduPlatform/components/Elements/Skeleton';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { AboutSection } from '../components/AboutSection';
import { CollegeComponent } from '../components/CollegeComponent';
import { CourseCriteria } from '../components/CourseCriteria';
import { CourseSyllabus } from '../components/CourseSyllabus';
import { CollegeFAQS } from '../components/FAQs';
import { HeroSection } from '../components/HeroSection';
import { JobProspects } from '../components/JobProspects';
import { ProfileTabs } from '../components/ProfileTabs';
import { courseHeaders, courseHeadersData } from '../constants';
import { useCourseDetail } from '../hooks/query/useCourseList';
import { CourseType, InstitutionParamsType } from '../types';
import { GenerateComponent } from '../utils/GenerateComponent';

type keyType<T> = keyof T;

const courseComponent: {
  [key: string]: {
    component: React.ElementType;
    componentProps?: BoxProps;
    sectionTitle?: string;
  };
} = {
  site: {
    component: AboutSection,
    componentProps: {
      pt: { base: 8, lg: 20 },
    },
  },
  join: {
    component: AboutSection,
    componentProps: {
      background: 'lightBlue',
      mt: { base: 8, lg: 20 },
      py: { base: 8, lg: 20 },
    },
  },
  syllabus: {
    component: CourseSyllabus,
  },
  job: {
    component: JobProspects,
    componentProps: { backgroundColor: 'lightBlue' },
  },
  criteria: {
    component: CourseCriteria,
  },
  FAQ: {
    component: CollegeFAQS,
    componentProps: { backgroundColor: 'lightBlue' },
  },
};

export const CourseDetail = () => {
  const { slug } = useParams<InstitutionParamsType>();
  const { data: courseDetails, isLoading } = useCourseDetail(slug ?? '');
  const headerData = courseHeadersData.map(({ header_code }) => header_code);
  const [isOutOfView, setIsOutOfView] = useState(false);

  const handleScroll = () => {
    const element = document.getElementById('herosection');
    if (element) {
      const rect = element.getBoundingClientRect();
      const isOut = rect.top >= window.innerHeight || rect.bottom <= 0;
      setIsOutOfView(isOut);
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  return (
    <AppLayout
      childContainerProps={{
        px: 0,
        gap: 0,
      }}
      logoBadgeProps={{
        position: 'absolute',
      }}
    >
      {isLoading ? (
        <NormalSkeleton
          isLoaded={!isLoading}
          height={'320px'}
          borderRadius={'10px'}
          width={'100%'}
          skeletonLength={1}
        />
      ) : (
        <HeroSection courseData={courseDetails?.course_data} />
      )}

      <ProfileTabs collegeHeader={courseHeadersData} isAtTop={isOutOfView} />
      {isLoading ? (
        <CollegeComponent>
          <Spinner />
        </CollegeComponent>
      ) : (
        courseDetails &&
        headerData?.map((header, index: number) => (
          <React.Fragment key={header + index}>
            {courseComponent[header] && (
              <CollegeComponent
                componentProps={courseComponent[header].componentProps}
                id={header}
              >
                {GenerateComponent(
                  courseComponent[header].component,
                  courseHeaders[header as keyof typeof courseHeaders],
                  courseDetails[
                    courseHeaders[
                      header as keyof typeof courseHeaders
                    ] as keyType<CourseType>
                  ],
                  courseComponent[header].sectionTitle,
                  true,
                )}
              </CollegeComponent>
            )}
          </React.Fragment>
        ))
      )}
    </AppLayout>
  );
};
