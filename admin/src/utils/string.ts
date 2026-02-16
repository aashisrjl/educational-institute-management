import { imageBaseURL } from "@sikaai/service/service-axois";

export const getTypeId = (path: string) => {
  const parts = path.split("/");

  const type = parts[2];
  const id = parts[3];

  return { type, id };
};

export function getKeyByValue(enumObj: any, value: string): string | null {
  for (const key in enumObj) {
    if (enumObj[key] === value) {
      return key;
    }
  }
  return null; // If value not found
}

// Makes 'abcd' to 'Abcd'
export function titleCase(string: string) {
  try {
    return string[0].toUpperCase() + string.slice(1).toLowerCase();
  } catch (error) {
    return string;
  }
}

// Get Image Full URL
export const getImageURL = (path: string) => {
  if (!path) return "";
  return `${imageBaseURL}${path}`;
};

// This converts 1.66667 to 1.67 and 1.0000 to 1
export function formatNumberString(str: string): string {
  const number = parseFloat(str);
  const trimmedNumber = number.toFixed(2); // "1.00" or "1.67"

  if (parseFloat(trimmedNumber) === parseInt(trimmedNumber)) {
    return parseInt(trimmedNumber).toString(); // "1"
  } else {
    return trimmedNumber; // "1.67"
  }
}

// Title Case with remove underscored
export function titleCaseUnderscore(string: string) {
  // Replace underscores with spaces
  const formattedString = string.replace(/_/g, " ");

  // Convert the first character to uppercase and the rest to lowercase
  return (
    formattedString[0].toUpperCase() + formattedString.slice(1).toLowerCase()
  );
}
