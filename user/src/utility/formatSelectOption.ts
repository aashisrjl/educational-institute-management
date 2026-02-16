export const formatSelectOption = (
  data: Record<string, unknown>[],
  valueKey?: string,
  labelkey?: string,
) => {
  if (!data) return [];
  return data.map((option) => {
    const label = labelkey ? option[labelkey] : option?.name;
    const value = valueKey ? `${option[valueKey]}` : `${option?.id}`;
    return { value, label };
  });
};
