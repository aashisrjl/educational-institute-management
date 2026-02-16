import { Flex, FlexProps, Spinner } from '@chakra-ui/react';
import { colors } from '@eduPlatform/theme';

export const CustomSpinner = (flexProps: FlexProps) => {
  return (
    <Flex justifyContent={'center'} color={colors.primaryColor} {...flexProps}>
      <Spinner />
    </Flex>
  );
};
