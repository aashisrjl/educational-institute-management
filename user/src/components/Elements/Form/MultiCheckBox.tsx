import {
  Box,
  Checkbox,
  CheckboxGroup,
  Flex,
  HStack,
  Stack,
  Text,
} from '@chakra-ui/react';
import { FieldValues, useController } from 'react-hook-form';
import { FormWrapper } from './FormWrapper';
import { MultiCheckBoxProps } from './types';

export const MultiCheckBox = <TFieldValues extends FieldValues>({
  name,
  control,
  checkboxValues,
  isDisabled,
  ...rest
}: MultiCheckBoxProps<TFieldValues>) => {
  const {
    field,
    fieldState: { error },
  } = useController({ name, control });
  const { onChange, value } = field;
  return (
    <FormWrapper name={name} error={error}>
      <CheckboxGroup onChange={isDisabled ? undefined : onChange} value={value}>
        <Stack width={'100%'}>
          {checkboxValues?.map(({ label, value, count }) => (
            <HStack
              width={'100%'}
              justifyContent={'space-between'}
              alignItems={'start'}
              key={value}
              gap={3}
            >
              <Flex gap={4}>
                <Box>
                  <Checkbox
                    colorScheme="orange"
                    {...rest}
                    value={value}
                    isDisabled={isDisabled}
                  />
                </Box>
                <Box>{label}</Box>
              </Flex>
              <Text>{count}</Text>
            </HStack>
          ))}
        </Stack>
      </CheckboxGroup>
    </FormWrapper>
  );
};
