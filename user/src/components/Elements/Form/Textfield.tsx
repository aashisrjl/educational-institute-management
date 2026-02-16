import { Textarea } from '@chakra-ui/react';
import { FieldValues, useController } from 'react-hook-form';
import { FormWrapper } from './FormWrapper';
import { TextfieldProps } from './types';

export const Textfield = <TFieldValues extends FieldValues>({
  name,
  control,
  label,
  placeholder,
  isDisabled,
  hasBorder,
  required,
  ...rest
}: TextfieldProps<TFieldValues>) => {
  const {
    field,
    fieldState: { error },
  } = useController({ name, control });

  const { onChange, ...restFields } = field;
  return (
    <FormWrapper name={name} label={label} error={error} required={required}>
      <Textarea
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
    </FormWrapper>
  );
};
