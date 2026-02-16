import { Materials } from '@eduPlatform/enum';

export const formatMaterialOption = () => {
  const searchTypeOptions = Object.keys(Materials).map((key) => ({
    value: Materials[key as keyof typeof Materials],
    label: key
      // converting uppercase letter to lower case and adding space
      .replace(/[A-Z]/g, (match) => ' ' + match.toLowerCase())
      // converting first letter of string to uppercase
      .replace(/^.{0,1}/, (c) => c.toUpperCase()),
  }));
  return searchTypeOptions;
};
