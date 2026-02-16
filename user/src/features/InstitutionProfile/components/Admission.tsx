import { Flex, VStack } from '@chakra-ui/react';
import { SectionHeading } from '@eduPlatform/components/Elements/Heading/SectionHeading';
import { DynamicTable } from '@eduPlatform/components/Elements/Table';
import 'swiper/css/navigation';
import { AdmissionType, SectionHeaderContentType } from '../types';
import { NotFound } from '@eduPlatform/components/ErrorPage';

export const Admission = ({
  admission,
  siteHeaderContent,
}: {
  admission: AdmissionType[];
  siteHeaderContent?: SectionHeaderContentType;
}) => {
  const admissionData = admission.map(
    ({ class_name, GPA, minimum_subject_grades }) => {
      return { class_name, GPA, minimum_subject_grades };
    },
  );
  return (
    <VStack py={{ base: 8, lg: 20 }} gap={4} width={'100%'}>
      <SectionHeading
        title={siteHeaderContent?.site_title}
        subtitle={siteHeaderContent?.site_content}
        badge="ADMISSION"
      />
      {!admission?.length ? (
        <NotFound />
      ) : (
        <Flex width={'100%'} background={'white'} rounded={'xl'}>
          <DynamicTable
            data={admissionData}
            columns={[
              'Class',
              'Grade Point Average (G.P.A)',
              'Minimum Subject Grades',
            ]}
          />
        </Flex>
      )}
    </VStack>
  );
};
