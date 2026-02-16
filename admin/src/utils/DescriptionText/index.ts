export const getDescription = (text: string) => {
  if (text.length > 70) {
    return text.substring(0, 90) + "...";
  } else return text;
};
