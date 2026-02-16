export const formatFilterList = (
  data: Record<string, number | string>[],
  valueKey?: string,
  labelkey?: string,
  countKey?: string,
) => {
  if (!data) return [];
  return data.map((option) => {
    const label = (labelkey ? option[labelkey] : option?.name) as string;
    const value = valueKey ? `${option[valueKey]}` : `${option?.id}`;
    return countKey
      ? { value, label, count: option[countKey] as number }
      : { value, label };
  });
};
