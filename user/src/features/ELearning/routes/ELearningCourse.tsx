import { BoxProps, Spinner } from '@chakra-ui/react';
import { AppLayout } from '@eduPlatform/components/Elements/Layout/AppLayout';
import { Materials } from '@eduPlatform/enum';
import { GenerateComponent } from '@eduPlatform/features/InstitutionProfile';
import { useParams } from 'react-router-dom';
import { AboutMaterials } from '../components/About';
import { AudioVideo } from '../components/AudioVideo';
import { Books } from '../components/Books';
import { ELearningComponent } from '../components/ELearningComponent';
import { ELearningTabs } from '../components/ELearningTabs';
import { HeroSection } from '../components/HeroSection';
import { LiveClasses } from '../components/LiveClasses';
import { Notes } from '../components/Notes';
import { QuestionSets } from '../components/QuestionSet';
import { Syllabus } from '../components/Syllabus';
import { useMaterialQuery } from '../hooks/query/useMaterialsQuery';
import { DetailsType } from '../types';

const courseComponent: {
  component: React.ElementType;
  componentProps?: BoxProps;
  key: string;
}[] = [
  { component: AboutMaterials, key: 'details' },
  {
    component: Books,
    key: 'books',
    componentProps: { bg: 'lightBlue' },
  },
  {
    component: LiveClasses,
    key: 'live_classes',
  },
  {
    component: AudioVideo,
    key: 'audio_video',
  },
  {
    component: QuestionSets,
    key: 'question_set_solution',
    componentProps: { bg: 'lightBlue' },
  },
  {
    component: Syllabus,
    key: 'exam_pattern',
  },
  {
    component: Notes,
    key: 'notes',
    componentProps: { bg: 'lightBlue' },
  },
];

export const ELearningCourse = () => {
  const { id } = useParams();
  const { data: courseData, isLoading } = useMaterialQuery(
    Number(id),
    Materials.course,
  );
  const headers = courseComponent.map(({ key }) => key);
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
      <HeroSection
        details={courseData?.details ?? ({} as DetailsType)}
        type={Materials.course}
      />
      <ELearningComponent componentProps={{ py: 0 }}>
        <ELearningTabs header={headers} />
      </ELearningComponent>
      {isLoading ? (
        <ELearningComponent>
          <Spinner />
        </ELearningComponent>
      ) : (
        courseComponent &&
        courseComponent?.map(
          ({ component, componentProps, key }, index: number) => (
            <ELearningComponent
              componentProps={componentProps}
              key={index}
              id={key}
            >
              {GenerateComponent(
                component,
                key,
                courseData && courseData[key as keyof typeof courseData],
                '',
                false,
              )}
            </ELearningComponent>
          ),
        )
      )}
    </AppLayout>
  );
};
