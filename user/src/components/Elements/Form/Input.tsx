import {
  Input as ChakraInput,
  InputGroup,
  InputLeftElement,
  InputRightElement,
} from '@chakra-ui/react';
import { FieldValues, useController } from 'react-hook-form';
import { FormWrapper } from './FormWrapper';
import { InputProps } from './types';

export const Input = <TFieldValues extends FieldValues>({
  name,
  control,
  label,
  placeholder,
  leftElement,
  rightElement,
  isDisabled,
  hasBorder,
  required,
  ...rest
}: InputProps<TFieldValues>) => {
  const {
    field,
    fieldState: { error },
  } = useController({ name, control });

  const { onChange, ...restFields } = field;
  return (
    <FormWrapper name={name} label={label} error={error} required={required}>
      <InputGroup>
        {leftElement && <InputLeftElement>{leftElement}</InputLeftElement>}
        <ChakraInput
          placeholder={placeholder}
          isDisabled={isDisabled}
          _placeholder={{ fontSize: 'sm' }}
          fontSize={'sm'}
          {...rest}
          {...restFields}
          onChange={isDisabled ? undefined : onChange}
          _disabled={{ borderColor: 'inherit', cursor: 'not-allowed' }}
          borderWidth={hasBorder ? '1px' : '0px'}
          _focusVisible={
            hasBorder
              ? {
                  borderWidth: '1px',
                  borderColor: 'secondaryColor',
                }
              : {
                  border: 'none',
                }
          }
          _groupInvalid={{
            boxShadow: 'none !important',
            borderColor: 'errorColor',
          }}
        />
        {rightElement && (
          <InputRightElement width={'max-content'}>
            {rightElement}
          </InputRightElement>
        )}
      </InputGroup>
    </FormWrapper>
  );
};
