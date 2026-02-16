import { Select as ChakraSelect } from '@chakra-ui/react';
import { FieldValues, useController } from 'react-hook-form';
import { FormWrapper } from './FormWrapper';
import { SelectProps } from './types';
export const Select = <TFieldValues extends FieldValues>({
  name,
  options,
  control,
  ...rest
}: SelectProps<TFieldValues>) => {
  const {
    field,
    fieldState: { error },
  } = useController({ name, control });
  const { onChange, ...restFields } = field;
  return (
    <FormWrapper name={name} error={error}>
      <ChakraSelect {...rest} {...restFields} onChange={onChange}>
        {options?.map((option) => (
          <option value={option} key={option}>
            {option}
          </option>
        ))}
      </ChakraSelect>
    </FormWrapper>
  );
};
