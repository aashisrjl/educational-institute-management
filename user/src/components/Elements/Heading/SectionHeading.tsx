import { Box, Text } from '@chakra-ui/react';
import { SectionHeadingProps } from './types';

export const SectionHeading = ({
  badge,
  title,
  subtitle,
}: SectionHeadingProps) => {
  return (
    <Box display={'flex'} flexDirection={'column'} alignItems={'center'}>
      {badge && (
        <Text textTransform={'uppercase'} textStyle={'sectionBadge'}>
          {badge}
        </Text>
      )}
      <Text
        textStyle={'sectionHeading'}
        textAlign={'center'}
        wordBreak={'break-word'}
      >
        {title}
      </Text>
      <Text color={'gray.700'} textAlign={'center'} wordBreak={'break-word'}>
        {subtitle}
      </Text>
    </Box>
  );
};
