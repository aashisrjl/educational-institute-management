import { Text, VStack } from '@chakra-ui/react';
import { colors } from '@eduPlatform/theme';
type SectionHead = {
  header: string;
  title?: string;
  caption?: string;
};

export const SectionHead = ({ caption, header, title }: SectionHead) => {
  return (
    <VStack alignItems={'center'} gap={1}>
      <Text
        textAlign="center"
        color={colors.primary[500]}
        fontSize={'sm'}
        fontWeight={'800'}
      >
        {header}
      </Text>
      <Text
        textAlign="center"
        fontSize={'xl'}
        fontWeight={'800'}
        wordBreak={'break-word'}
        whiteSpace={'wrap'}
      >
        {title}
      </Text>
      <Text
        textAlign="center"
        fontWeight={'400'}
        wordBreak={'break-word'}
        whiteSpace={'wrap'}
      >
        {caption}
      </Text>
    </VStack>
  );
};
