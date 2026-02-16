import {
  Box,
  HStack,
  Image,
  Radio,
  SimpleGrid,
  Text,
  VStack,
} from '@chakra-ui/react';
import { QuestionImage } from '@eduPlatform/assets/images';
import { imagePath } from '@eduPlatform/utility/imagePath';
import { RadioProp } from './types';
import { PreviewMathText } from '@eduPlatform/components/PreviewMathText';

export const RadioValue = ({
  value,
  label,
  hasImage,
  colorScheme,
  maxW,
  borderColor,
  number,
  id,
}: RadioProp) => {
  return (
    <Radio
      value={value}
      colorScheme={colorScheme ?? 'orange'}
      flex={1}
      maxW={maxW ?? 'unset'}
      whiteSpace={'wrap'}
      borderColor={borderColor ?? 'gray.300'}
      id={id}
      alignItems={{ base: 'start', md: 'center' }}
    >
      {!hasImage && typeof label === 'string' && (
        <HStack gap={1}>
          {number && (
            <Text display={'inline-block'} fontSize={'15px'}>
              {number}.
            </Text>
          )}
          <PreviewMathText text={label ?? ''} />
        </HStack>
      )}
      {hasImage && label && typeof label !== 'string' && (
        <HStack alignItems={{ base: 'start', md: 'center' }} gap={2}>
          {number && <Text display={'inline-block'}>{number}.</Text>}
          <VStack>
            <SimpleGrid
              columns={label?.image?.length > 1 ? { base: 1, md: 2 } : 1}
              gap={4}
            >
              {label?.image?.map((img, index) => (
                <Box
                  key={index}
                  display={'flex'}
                  height={48}
                  backgroundImage={!img ? QuestionImage : ''}
                  gap={4}
                >
                  <Image
                    src={imagePath(img)}
                    w={48}
                    height={'100%'}
                    borderRadius={'16px'}
                  />
                </Box>
              ))}
            </SimpleGrid>
            {label?.text && (
              <Text textAlign={'center'} fontWeight={500}>
                {label?.text}
              </Text>
            )}
          </VStack>
        </HStack>
      )}
    </Radio>
  );
};
