import { VStack } from '@chakra-ui/react';
import { AppLayout } from '@eduPlatform/components/Elements/Layout/AppLayout';
import { MarkdownContent } from '@eduPlatform/components/MarkdownContent';
import PrivacyPolicyText from '@eduPlatform/texts/privacyPolicy.md';
export const Policy = () => {
  return (
    <AppLayout>
      <VStack borderRadius={16} gap={4} px={10}>
        <MarkdownContent
          text={PrivacyPolicyText}
          containerProps={{ background: 'secondary.50' }}
        />
      </VStack>
    </AppLayout>
  );
};
