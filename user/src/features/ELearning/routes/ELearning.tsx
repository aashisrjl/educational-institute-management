import { BoxProps, Spinner } from '@chakra-ui/react';
import { AppLayout } from '@eduPlatform/components/Elements/Layout/AppLayout';
import { GenerateComponent } from '@eduPlatform/features/InstitutionProfile';
import React from 'react';
import { AudioVideo } from '../components/AudioVideo';
import { ELearningPageBanner } from '../components/Banner';
import { ELearningComponent } from '../components/ELearningComponent';
import { Insights } from '../components/Insights';
import { Notes } from '../components/Notes';
import { PopularBooks } from '../components/PopularBooks';
import { QuestionSets } from '../components/QuestionSet';
import { useLmsHomeQuery } from '../hooks/query';

const eLearningComponent: {
  component: React.ElementType;
  componentProps?: BoxProps;
  key: string;
}[] = [
  { component: Insights, key: 'insights' },
  {
    component: PopularBooks,
    key: 'popular_books',
    componentProps: { bg: 'lightBlue' },
  },
  {
    component: Notes,
    key: 'notes',
  },
  {
    component: AudioVideo,
    key: 'audio_video',
    componentProps: { bg: 'lightBlue' },
  },
  {
    component: QuestionSets,
    key: 'question_set_solution',
  },
];

export const ELearning = () => {
  const { data: lmsHomepage, isLoading } = useLmsHomeQuery();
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
      <ELearningPageBanner />
      {isLoading ? (
        <ELearningComponent>
          <Spinner />
        </ELearningComponent>
      ) : (
        <>
          {eLearningComponent &&
            eLearningComponent?.map(
              ({ component, componentProps, key }, index: number) => (
                <ELearningComponent componentProps={componentProps} key={index}>
                  {GenerateComponent(
                    component,
                    key,
                    lmsHomepage && lmsHomepage[key as keyof typeof lmsHomepage],
                    '',
                    true,
                  )}
                </ELearningComponent>
              ),
            )}
        </>
      )}
    </AppLayout>
  );
};
