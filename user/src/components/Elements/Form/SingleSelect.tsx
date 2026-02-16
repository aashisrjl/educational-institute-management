import { Flex } from '@chakra-ui/react';
import { colors } from '@eduPlatform/theme';
import { FieldValues, useController } from 'react-hook-form';
import Select from 'react-select';
import { FormWrapper } from './FormWrapper';
import { ReactSelectProps, selectOptionType } from './types';

export const SingleSelect = <TFieldValues extends FieldValues>({
  name,
  control,
  label,
  selectOption,
  required,
  isSearchable,
  hasNoBorder,
  ...rest
}: ReactSelectProps<TFieldValues>) => {
  const {
    field,
    fieldState: { error },
  } = useController({ name, control });
  const { onChange, value: fieldValue } = field;

  return (
    <FormWrapper name={name} error={error} label={label} required={required}>
      <Flex width={'100%'}>
        <Select
          options={selectOption}
          components={{
            IndicatorSeparator: () => null,
          }}
          defaultValue={
            fieldValue &&
            selectOption?.filter((item) => item.value == fieldValue)[0]
          }
          isSearchable={isSearchable}
          value={
            fieldValue &&
            selectOption?.filter((item) => item.value === fieldValue)[0]
          }
          onChange={(value) => {
            const optionValue = value as selectOptionType;
            onChange(optionValue?.value);
          }}
          styles={{
            container: (baseStyles) => ({
              ...baseStyles,
              borderColor: hasNoBorder
                ? 'transparent'
                : colors.primaryColor[500],
              width: '100%',
              fontSize: '14px',
            }),
            placeholder: (baseStyles) => ({
              ...baseStyles,
              color: colors.gray[500],
              fontSize: '14px',
            }),
            control: (baseStyles) => ({
              ...baseStyles,
              paddingLeft: 4,
              paddingRight: 4,
              width: '100%',
              height: '40px',
              background: 'transparent',
              borderColor: hasNoBorder ? 'transparent' : colors.gray[200],
              boxShadow: 'none',
              borderRadius: '6px',
              '&:hover': {
                borderColor: hasNoBorder ? 'transparent' : colors.gray[300],
              },
            }),
          }}
          {...rest}
        />
      </Flex>
    </FormWrapper>
  );
};
