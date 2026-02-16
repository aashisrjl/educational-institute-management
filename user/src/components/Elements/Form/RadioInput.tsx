import { RadioGroup, SimpleGrid } from '@chakra-ui/react';
import { FieldValues, useController } from 'react-hook-form';
import { FormWrapper } from './FormWrapper';
import { RadioValue } from './RadioValue';
import { RadioButtonProps } from './types';
import { generateAlphabetNumerals } from '@eduPlatform/utility/generateNumber';

export const RadioInput = <TFieldValues extends FieldValues>({
  name,
  control,
  radioLabels,
  values,
  columns,
  label,
  gap,
  color,
  colorScheme,
  borderColor,
  required,
  hasNumber,
}: RadioButtonProps<TFieldValues>) => {
  const {
    field,
    fieldState: { error },
  } = useController({ name, control });
  const { onChange, value: fieldvalue } = field;
  return (
    <FormWrapper name={name} error={error} label={label} required={required}>
      <RadioGroup
        onChange={onChange}
        defaultValue={fieldvalue && fieldvalue}
        value={fieldvalue}
        id={name}
      >
        <SimpleGrid columns={columns} rowGap={4} gap={gap}>
          {radioLabels &&
            radioLabels?.map((radioValue, index) => (
              <RadioValue
                borderColor={borderColor}
                colorScheme={colorScheme}
                index={index}
                key={index}
                color={color}
                id={`${name},${radioValue.value}`}
                value={radioValue.value}
                label={radioValue.label}
                hasImage={radioValue.hasImage}
                number={
                  hasNumber
                    ? generateAlphabetNumerals({ index, isUpperCase: true })
                    : undefined
                }
              />
            ))}
          {values &&
            values?.map((value, index) => (
              <RadioValue
                index={index}
                key={index}
                color={color}
                value={value}
                id={`${name},${value}`}
                label={value}
              />
            ))}
        </SimpleGrid>
      </RadioGroup>
    </FormWrapper>
  );
};
