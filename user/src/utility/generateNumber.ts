const generateAlphabetNumerals = ({
  index,
  isUpperCase,
}: {
  index: number;
  isUpperCase: boolean;
}) => {
  const numerals = isUpperCase
    ? (index + 1 + 9).toString(36).toUpperCase()
    : (index + 1 + 9).toString(36).toLowerCase();
  return numerals;
};

export { generateAlphabetNumerals };
