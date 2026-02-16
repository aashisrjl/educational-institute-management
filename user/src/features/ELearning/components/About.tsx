import { Text, VStack } from '@chakra-ui/react';
import { SiteHeaderContentType } from '../types';

export const AboutMaterials = ({
  siteHeaderContent,
}: {
  siteHeaderContent: SiteHeaderContentType;
}) => {
  return (
    <VStack alignItems={'start'} width={'100%'} maxW={'100%'}>
      <VStack alignItems={'start'}>
        <Text textStyle={'sectionBadge'} textTransform={'uppercase'}>
          {'About Section'}
        </Text>
        <Text
          textStyle={'sectionHeading'}
          wordBreak={'break-word'}
          whiteSpace={'wrap'}
        >
          {siteHeaderContent?.site_title}
        </Text>
      </VStack>
      <Text
        color={'gray.600'}
        fontSize={{ base: 'sm', '2xl': 'md' }}
        whiteSpace={'pre-line'}
        wordBreak={'break-word'}
        textAlign={'justify'}
      >
        {siteHeaderContent?.site_content}
      </Text>
    </VStack>
  );
};
