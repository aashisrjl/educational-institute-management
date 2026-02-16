export function generateFullName({
  first_name,
  last_name,
  middle_name,
}: {
  first_name: string;
  middle_name: string;
  last_name: string;
}): string {
  // Trim any extra spaces and handle empty middleName
  const fullName =
    `${first_name.trim()} ${middle_name.trim()} ${last_name.trim()}`
      .replace(/\s+/g, " ")
      .trim();
  return fullName;
}
