import { Checkbox } from '@chakra-ui/react';
import { FieldValues, useController } from 'react-hook-form';
import { FormWrapper } from './FormWrapper';
import { CheckBoxProps } from './types';

export const CheckBox = <TFieldValues extends FieldValues>({
  name,
  control,
  checkBoxLabel,
  isDisabled,
  ...rest
}: CheckBoxProps<TFieldValues>) => {
  const {
    field,
    fieldState: { error },
  } = useController({ name, control });

  return (
    <FormWrapper name={name} error={error}>
      <Checkbox
        colorScheme="orange"
        {...rest}
        isChecked={!!field.value}
        onChange={
          isDisabled ? undefined : (e) => field.onChange(e.target.checked)
        }
        isDisabled={isDisabled}
      >
        {checkBoxLabel}
      </Checkbox>
    </FormWrapper>
  );
};
