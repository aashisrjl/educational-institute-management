import React, { useMemo } from 'react';
import { Text } from '@chakra-ui/react';

interface Option {
  [key: string]: number | string | React.ReactNode;
}

interface FormattedOption {
  value: string;
  label: string | React.ReactNode;
  count?: number;
}

interface FormatLisFilterOptions {
  valueKey?: string;
  labelKey?: string;
  countKey?: string;
  subValueKey?: string;
}

export const useFormatList = (
  data: Option[],
  options: FormatLisFilterOptions = {},
): FormattedOption[] => {
  const { valueKey = 'id', labelKey = 'name', countKey, subValueKey } = options;

  return useMemo(() => {
    if (!data || !Array.isArray(data)) {
      return [];
    }

    return data.map((option) => {
      const label = (labelKey ? option[labelKey] : option.name) as string;
      const value = valueKey ? `${option[valueKey]}` : `${option.id}`;
      const sub = subValueKey ? `${option[subValueKey]}` : '';
      const labelValue = sub ? (
        <Text key={value}>
          {label}
          <sub style={{ marginLeft: 2 }}>{sub}</sub>
        </Text>
      ) : null;

      const formattedOption: FormattedOption = {
        value,
        label: labelValue ?? label,
      };

      if (countKey && option[countKey] !== undefined) {
        formattedOption.count = option[countKey] as number;
      }
      return formattedOption;
    });
  }, [data, valueKey, labelKey, countKey, subValueKey]);
};
