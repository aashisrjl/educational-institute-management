import { VStack } from '@chakra-ui/react';
import { SectionHeading } from '@eduPlatform/components/Elements/Heading/SectionHeading';
import { DynamicTable } from '@eduPlatform/components/Elements/Table';
import { ExamPatternType, SiteHeaderContentType } from '../types';

export const Syllabus = ({
  examPattern,
  siteHeaderContent,
}: {
  examPattern: ExamPatternType[];
  siteHeaderContent?: SiteHeaderContentType;
}) => {
  const examPatternData =
    examPattern?.length > 0
      ? examPattern.map(
          ({
            section_name,
            number_of_questions,
            maximum_marks,
            section_topics,
          }) => ({
            section_name,
            number_of_questions,
            maximum_marks,
            section_topics,
          }),
        )
      : [];
  return (
    <VStack gap={4} width={'100%'}>
      <SectionHeading
        title={siteHeaderContent?.site_title}
        subtitle={siteHeaderContent?.site_content}
        badge="SYLLABUS"
      />
      <DynamicTable
        data={examPatternData ?? []}
        columns={['Section', 'No of Questions', 'Maximum Marks', 'Topics']}
      />
    </VStack>
  );
};
