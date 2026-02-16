import {
  FormControl,
  FormErrorMessage,
  FormLabel,
  VStack,
  Text,
} from '@chakra-ui/react';
import { FormWrapperProps } from './types';

export const FormWrapper = ({
  label,
  children,
  error,
  required,
}: FormWrapperProps) => {
  return (
    <FormControl isInvalid={!!error} as={VStack} alignItems={'start'} gap={0}>
      {label && (
        <FormLabel
          fontSize={'sm'}
          color={'gray.700'}
          fontWeight={600}
          display={'flex'}
          gap={1}
        >
          <Text>{label}</Text>

          <Text
            color={'errorColor'}
            fontSize={'lg'}
            visibility={required ? 'visible' : 'hidden'}
          >
            *
          </Text>
        </FormLabel>
      )}
      {children}
      {error && <FormErrorMessage>{error?.message}</FormErrorMessage>}
    </FormControl>
  );
};
