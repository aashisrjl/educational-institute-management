import { Button, HStack, VStack } from '@chakra-ui/react';
import { ArrowLeftPrimary } from '@eduPlatform/assets/svg';
import { AuthLayout } from '@eduPlatform/components/Elements';
import { MarkdownContent } from '@eduPlatform/components/MarkdownContent';
import PrivacyPolicyText from '@eduPlatform/texts/privacyPolicy.md';
import TermsAndCondition from '@eduPlatform/texts/termsAndCondition.md';
export const PrivacyPolicy = ({
  onDecline,
  onAccept,
  onBack,
}: {
  onDecline: () => void;
  onAccept: 'button' | 'reset' | 'submit' | undefined;
  onBack: () => void;
}) => {
  return (
    <AuthLayout>
      <VStack height={'75dvh'} gap={4}>
        <Button
          variant={'primary_light'}
          alignSelf={'start'}
          leftIcon={<ArrowLeftPrimary />}
          onClick={onBack}
        >
          Go Back
        </Button>
        <VStack
          overflowY={'scroll'}
          borderRadius={16}
          gap={4}
          pr={2}
          css={{
            '&::-webkit-scrollbar': {
              width: '8px',
            },
            '&::-webkit-scrollbar-track': {
              backgroundColor: '#EDF2F7',
              width: '4px',
            },
            '&::-webkit-scrollbar-thumb': {
              backgroundColor: '#A0AEC0',
              borderRadius: '4px',
            },
            '&::-webkit-scrollbar-thumb:hover': {
              backgroundColor: '#A0AEC0',
            },
          }}
        >
          <MarkdownContent
            text={PrivacyPolicyText}
            containerProps={{ background: 'secondary.50' }}
          />
          <MarkdownContent
            text={TermsAndCondition}
            containerProps={{ background: 'secondary.50' }}
          />
        </VStack>
        <HStack w={'100%'}>
          <Button flex={1} variant={'light_red'} onClick={onDecline}>
            Decline
          </Button>
          <Button flex={1} type={onAccept}>
            Accept
          </Button>
        </HStack>
      </VStack>
    </AuthLayout>
  );
};
