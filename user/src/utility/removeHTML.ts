/**
 * Removes HTML tags and unnecessary entities like &nbsp; from a given string.
 * Ensures a fallback value if the resulting string is empty.
 * @param html - The string containing HTML tags and entities, or a number like 0.
 * @param fallback - The fallback string to return if the input is null/undefined or results in an empty string. Defaults to '-'.
 * @returns A plain text string without HTML tags or entities, or the fallback value.
 */
export const removeHtml = (
  html: string | number | null | undefined,
  fallback = '-',
): string => {
  if (html === null || html === undefined || html === '') return fallback; // Handle null/undefined cases
  const cleaned =
    typeof html === 'string'
      ? html
          .replace(/<\/?[^>]+(>|$)/g, '') // Remove HTML tags
          .replace(/&nbsp;|&#160;/g, '') // Remove non-breaking spaces
          .replace(/\s+/g, ' ') // Replace multiple spaces with a single space
          .trim() // Remove leading and trailing spaces
      : html.toString(); // Convert number (e.g., 0) to a string
  return cleaned || fallback; // Return cleaned string or fallback if empty
};
