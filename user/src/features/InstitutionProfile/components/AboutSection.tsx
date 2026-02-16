import { Box, Text, VStack } from '@chakra-ui/react';
import { DescriptionType, SiteHeaderType } from '../types';
import { PreviewMathText } from '@eduPlatform/components/PreviewMathText';

export const AboutSection = ({
  aboutUs,
  whyThisCourse,
  siteTitleContent,
  sectionTitle,
}: {
  aboutUs?: SiteHeaderType;
  whyThisCourse?: DescriptionType;
  siteTitleContent?: SiteHeaderType;
  sectionTitle?: string;
}) => {
  return (
    <>
      {(aboutUs || siteTitleContent) && (
        <VStack alignItems={'start'} width={'100%'} maxW={'100%'}>
          <VStack alignItems={'start'}>
            {sectionTitle && (
              <Text textStyle={'sectionBadge'} textTransform={'uppercase'}>
                {sectionTitle}
              </Text>
            )}
            <Text
              textStyle={'sectionHeading'}
              wordBreak={'break-word'}
              whiteSpace={'wrap'}
            >
              {aboutUs?.site_title ?? siteTitleContent?.site_title}
            </Text>
          </VStack>
          <Box
            color={'gray.600'}
            fontSize={{ base: 'sm', '2xl': 'md' }}
            whiteSpace={'pre-line'}
            wordBreak={'break-word'}
          >
            <PreviewMathText
              text={
                aboutUs?.site_content ?? siteTitleContent?.site_content ?? ''
              }
            />
          </Box>
        </VStack>
      )}
      {whyThisCourse && (
        <VStack alignItems={'start'} width={'100%'}>
          <VStack alignItems={'start'}>
            <Text
              textStyle={'sectionBadge'}
              textTransform={'uppercase'}
              wordBreak={'break-word'}
            >
              {sectionTitle}
            </Text>
            <Text textStyle={'sectionHeading'} wordBreak={'break-word'}>
              {whyThisCourse?.title}
            </Text>
          </VStack>
          <Box
            color={'gray.600'}
            fontSize={{ base: 'sm', '2xl': 'md' }}
            textAlign={'justify'}
            whiteSpace={'pre-line'}
            wordBreak={'break-word'}
          >
            <PreviewMathText text={whyThisCourse?.description ?? ''} />
          </Box>
        </VStack>
      )}
    </>
  );
};
