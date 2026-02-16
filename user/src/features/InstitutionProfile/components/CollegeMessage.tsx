import { VStack, Text, HStack, Box, Image } from '@chakra-ui/react';
import { imagePath } from '@eduPlatform/utility/imagePath';
import { MessageType } from '../types';
import { PreviewMathText } from '@eduPlatform/components/PreviewMathText';

export const CollegeMessage = ({ message }: { message: MessageType }) => {
  return (
    <HStack
      width={'100%'}
      flexDirection={{ base: 'column-reverse', xl: 'row' }}
      gap={{ base: 8, lg: 20 }}
    >
      {message.image && (
        <Box h={'350px'} display={'flex'}>
          <Image
            src={imagePath(message.image)}
            borderRadius={'16px'}
            height={'100%'}
            w={{ sm: '250px' }}
          />
        </Box>
      )}

      <VStack alignItems={'start'} width={'100%'} gap={4} flex={'70%'}>
        <VStack alignItems={'start'}>
          <Text
            textStyle={'sectionBadge'}
            textTransform={'uppercase'}
            wordBreak={'break-word'}
          >
            {message?.message_title}
          </Text>
          <Text textStyle={'sectionHeading'} wordBreak={'break-word'}>
            {message?.message_sub_title}
          </Text>
        </VStack>
        <Box
          color={'gray.600'}
          fontSize={{ base: 'sm', '2xl': 'md' }}
          textAlign={'justify'}
          whiteSpace={'pre-line'}
          wordBreak={'break-word'}
        >
          <PreviewMathText text={message?.message} />
        </Box>
        <VStack alignItems={'start'}>
          <Text
            textStyle={'sectionBadge'}
            fontSize={{ '2xl': 'xl' }}
            wordBreak={'break-word'}
          >
            {message?.message_by}
          </Text>
          <Text
            color={'gray.700'}
            fontStyle={'15px'}
            fontWeight={500}
            wordBreak={'break-word'}
          >
            {message?.designation}
          </Text>
        </VStack>
      </VStack>
    </HStack>
  );
};
