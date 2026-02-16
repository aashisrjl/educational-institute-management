import { Box, VStack } from '@chakra-ui/react';
import { SectionHead } from '@eduPlatform/components/Elements/Heading/SectionHead';
import { DescriptionType } from '../types';
import { PreviewMathText } from '@eduPlatform/components/PreviewMathText';

export const CourseCriteria = ({ criteria }: { criteria: DescriptionType }) => {
  return (
    <VStack width={'100%'} py={{ base: 8, lg: 20 }} gap={4}>
      <SectionHead header="CRITERIA" title={criteria?.title} />
      <Box
        color={'gray.600'}
        fontSize={{ base: 'sm', '2xl': 'md' }}
        textAlign={'justify'}
        whiteSpace={'pre-line'}
        wordBreak={'break-word'}
      >
        <PreviewMathText text={criteria?.description} />
      </Box>
    </VStack>
  );
};
