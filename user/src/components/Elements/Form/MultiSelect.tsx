import { Flex } from '@chakra-ui/react';
import { colors } from '@eduPlatform/theme';
import { FieldValues, useController } from 'react-hook-form';
import Select from 'react-select';
import { FormWrapper } from './FormWrapper';
import { ReactSelectProps, selectOptionType } from './types';

export const MultiSelect = <TFieldValues extends FieldValues>({
  name,
  control,
  label,
  selectOption,
  required,
  isSearchable,
  selectedOptions,
  setSelectedOptions,
}: ReactSelectProps<TFieldValues>) => {
  const {
    field,
    fieldState: { error },
  } = useController({ name, control });
  const { onChange } = field;

  return (
    <FormWrapper name={name} error={error} label={label} required={required}>
      <Flex width={'100%'}>
        <Select
          isMulti
          options={selectOption}
          components={{
            IndicatorSeparator: () => null,
          }}
          isSearchable={isSearchable}
          onChange={(value) => {
            onChange(value?.map((values) => values.value));
            setSelectedOptions &&
              setSelectedOptions(value as selectOptionType[]);
          }}
          value={selectedOptions}
          styles={{
            container: (baseStyles) => ({
              ...baseStyles,
              borderColor: colors.primaryColor[500],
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
              height: 'auto',
              borderColor: colors.gray[200],
              boxShadow: 'none',
              borderRadius: '6px',
              '&:hover': {
                borderColor: colors.gray[300],
              },
            }),
            multiValue: (baseStyles) => ({
              ...baseStyles,
              background: colors.secondary[50],
              color: colors.secondaryColor,
              borderRadius: '4px',
            }),
            multiValueLabel: (baseStyles) => ({
              ...baseStyles,
              color: colors.secondaryColor,
              fontSize: '12px',
              fontWeight: 500,
            }),
          }}
          isClearable
        />
      </Flex>
    </FormWrapper>
  );
};
