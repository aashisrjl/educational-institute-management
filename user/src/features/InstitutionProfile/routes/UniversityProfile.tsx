import { BoxProps, Spinner } from '@chakra-ui/react';
import { AppLayout } from '@eduPlatform/components/Elements/Layout/AppLayout';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { CollegeComponent } from '../components/CollegeComponent';
import { CollegeGallery } from '../components/CollegeGallery';
import { CollegeInfo } from '../components/CollegeInfo';
import { CollegeScholarShip } from '../components/CollegeScholarship';
import { CourseByCateogry } from '../components/CourseByCategory';
import { CollegeFAQS } from '../components/FAQs';
import { HeroSection } from '../components/HeroSection';
import { NewsArticle } from '../components/NewsArticle';
import { ProfileTabs } from '../components/ProfileTabs';
import { QuestionAnswer } from '../components/QuestionAnswer';
import { RatingSection } from '../components/RatingSection';
import { collegeHeaders } from '../constants';
import { useUniversityProfile } from '../hooks/query/useCollegeProfile';
import {
  CollegeDetailType,
  InstitutionParamsType,
  UniversityProfileType,
} from '../types';
import { GenerateComponent } from '../utils/GenerateComponent';
import { NormalSkeleton } from '@eduPlatform/components/Elements/Skeleton';

type keyType<T> = keyof T;

const profileComponents: {
  [key: string]: { component: React.ElementType; componentProps?: BoxProps };
} = {
  info: {
    component: CollegeInfo,
  },
  course_fees: {
    component: CourseByCateogry,
    componentProps: { backgroundColor: 'lightBlue' },
  },
  article: { component: NewsArticle },
  rating: { component: RatingSection },
  scholarship: { component: CollegeScholarShip },
  gallery: { component: CollegeGallery },
  FAQ: {
    component: CollegeFAQS,
    componentProps: { backgroundColor: 'lightBlue' },
  },
  QNA: { component: QuestionAnswer },
};

export const UNIVERSITY_PROFILE = () => {
  const { slug } = useParams<InstitutionParamsType>();
  const { data: universityProfile, isLoading } = useUniversityProfile(
    slug ?? '',
  );
  const headerData = universityProfile?.university_header.map(
    ({ header_code }) => header_code,
  );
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
          height={{ base: '320px', lg: '420px' }}
          borderRadius={'10px'}
          width={'100%'}
          skeletonLength={1}
        />
      ) : (
        <HeroSection
          collegeData={
            universityProfile?.university_data ?? ({} as CollegeDetailType)
          }
        />
      )}
      <ProfileTabs
        collegeHeader={universityProfile?.university_header ?? []}
        isAtTop={isOutOfView}
      />
      {isLoading ? (
        <CollegeComponent>
          <Spinner />
        </CollegeComponent>
      ) : (
        universityProfile &&
        headerData?.map((header, index: number) => (
          <React.Fragment key={header + index}>
            {profileComponents[header] && (
              <CollegeComponent
                componentProps={profileComponents[header].componentProps}
                id={header}
              >
                {GenerateComponent(
                  profileComponents[header].component,
                  collegeHeaders[header as keyof typeof collegeHeaders],
                  universityProfile[
                    collegeHeaders[
                      header as keyof typeof collegeHeaders
                    ] as keyType<UniversityProfileType>
                  ],
                )}
              </CollegeComponent>
            )}
          </React.Fragment>
        ))
      )}
    </AppLayout>
  );
};
