import { VStack } from '@chakra-ui/react';
import { AppLayout } from '@eduPlatform/components/Elements/Layout/AppLayout';
import { MarkdownContent } from '@eduPlatform/components/MarkdownContent';
import TermsAndCondition from '@eduPlatform/texts/termsAndCondition.md';
export const TermsCondition = () => {
  return (
    <AppLayout>
      <VStack borderRadius={16} gap={4} px={10}>
        <MarkdownContent
          text={TermsAndCondition}
          containerProps={{ background: 'secondary.50' }}
        />
      </VStack>
    </AppLayout>
  );
};
