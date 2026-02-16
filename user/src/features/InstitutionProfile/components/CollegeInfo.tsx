import { VStack } from '@chakra-ui/react';
import { MessageType, SectionHeaderContentType } from '../types';
import { AboutSection } from './AboutSection';
import { CollegeMessage } from './CollegeMessage';

export const CollegeInfo = ({
  aboutUs,
  siteHeaderContent,
}: {
  aboutUs: MessageType;
  siteHeaderContent?: SectionHeaderContentType;
}) => {
  return (
    <VStack
      py={{ base: 8, lg: 14 }}
      gap={{ base: 8, lg: 20 }}
      alignItems={'start'}
      width={'100%'}
    >
      <AboutSection aboutUs={siteHeaderContent} sectionTitle="About us" />
      {!!aboutUs?.message && !!aboutUs?.message_sub_title && (
        <CollegeMessage message={aboutUs} />
      )}
    </VStack>
  );
};
