import { Image, Text, VStack } from '@chakra-ui/react';
import { StarMedalIllustration } from '@eduPlatform/assets/images';
import { ActivitiesBadgeProps } from './type';

export const ActivitiesBadge = ({
  title,
  value,
  color,
}: ActivitiesBadgeProps) => {
  return (
    <VStack
      p={'10px'}
      gap={'4px'}
      background={color}
      color={'white'}
      textAlign={'center'}
      fontSize={'sm'}
      flex={1}
      width={'100%'}
      minW={'120px'}
      borderRadius={'16px'}
    >
      <Image src={StarMedalIllustration} />
      <Text>{title}</Text>
      <Text fontWeight={700}>{value}</Text>
    </VStack>
  );
};
