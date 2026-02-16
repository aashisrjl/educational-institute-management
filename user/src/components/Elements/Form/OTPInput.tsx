import { PinInputField } from '@chakra-ui/react';
import { colors } from '@eduPlatform/theme/colors';

export const OTPInput = () => {
  return (
    <PinInputField
      width={{ base: 8, sm: 12 }}
      height={{ base: 8, sm: 12 }}
      border={`1px solid ${colors.gray[300]}`}
      textAlign={'center'}
      borderRadius={'md'}
      _focusVisible={{
        borderColor: colors.secondaryColor,
      }}
      _focus={{
        outline: 'none',
      }}
    />
  );
};
