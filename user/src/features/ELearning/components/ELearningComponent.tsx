import { BoxProps, VStack } from '@chakra-ui/react';

export const ELearningComponent = ({
  children,
  componentProps,
  id,
}: {
  children: React.ReactNode;
  componentProps?: BoxProps;
  id?: string;
}) => {
  return (
    <VStack
      px={{ base: 6, sm: 10, md: 24, lg: 28, xl: 32, '2xl': 56 }}
      py={{ base: 8, lg: 20 }}
      width={'100%'}
      background={'white'}
      id={id}
      {...componentProps}
    >
      {children}
    </VStack>
  );
};
