import { BoxProps, Spinner } from '@chakra-ui/react';
import { AppLayout } from '@eduPlatform/components/Elements/Layout/AppLayout';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Admission } from '../components/Admission';
import { CollegeComponent } from '../components/CollegeComponent';
import { CollegeGallery } from '../components/CollegeGallery';
import { CollegeInfo } from '../components/CollegeInfo';
import { CollegeScholarShip } from '../components/CollegeScholarship';
import { HeroSection } from '../components/HeroSection';
import { NewsArticle } from '../components/NewsArticle';
import { ProfileTabs } from '../components/ProfileTabs';
import { SchoolProgram } from '../components/SchoolPrograms';
import { schoolHeaders } from '../constants';
import { useSchoolProfile } from '../hooks/query/useCollegeProfile';
import {
  CollegeDetailType,
  InstitutionParamsType,
  SchoolProfileType,
} from '../types';
import { GenerateComponent } from '../utils/GenerateComponent';
import { InstitutionLocation } from '../components/InstitutionLocation';
import { NormalSkeleton } from '@eduPlatform/components/Elements/Skeleton';

type keyType<T> = keyof T;

const profileComponents: {
  [key: string]: { component: React.ElementType; componentProps?: BoxProps };
} = {
  info: {
    component: CollegeInfo,
  },
  program: { component: SchoolProgram },
  article: { component: NewsArticle },
  scholarship: { component: CollegeScholarShip },
  gallery: { component: CollegeGallery },
  admission: {
    component: Admission,
    componentProps: { background: 'gray.50' },
  },
  location: {
    component: InstitutionLocation,
  },
};

export const SchoolProfile = () => {
  const { slug } = useParams<InstitutionParamsType>();
  const { data: schoolProfile, isLoading } = useSchoolProfile(slug ?? '');
  const headerData = schoolProfile?.school_header.map(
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
          collegeData={schoolProfile?.school_data ?? ({} as CollegeDetailType)}
        />
      )}
      <ProfileTabs
        collegeHeader={schoolProfile?.school_header ?? []}
        isAtTop={isOutOfView}
      />
      {isLoading ? (
        <CollegeComponent>
          <Spinner />
        </CollegeComponent>
      ) : (
        schoolProfile &&
        headerData?.map((header, index: number) => (
          <React.Fragment key={header + index}>
            {profileComponents[header] && (
              <CollegeComponent
                componentProps={profileComponents[header].componentProps}
                id={header}
              >
                {GenerateComponent(
                  profileComponents[header].component,
                  schoolHeaders[header as keyof typeof schoolHeaders],
                  schoolProfile[
                    schoolHeaders[
                      header as keyof typeof schoolHeaders
                    ] as keyType<SchoolProfileType>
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
