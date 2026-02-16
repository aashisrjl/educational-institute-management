import { set, format, parseISO, parse, sub, subYears } from "date-fns";

export function formatDate(originalDate: string, isFullDate = true): string {
  if (!originalDate) return "-";
  const formate = isFullDate ? "dd MMM, yyyy hh:mm a" : "dd MMM, yyy";
  const parsedDate = parseISO(originalDate);
  const formattedDate = format(parsedDate, formate);
  return formattedDate;
}

export function combineAndFormatDateTime(
  dateString: string,
  timeString: string
) {
  if (!dateString || !timeString) return "-";
  const date = parseISO(dateString);
  const [hours, minutes, seconds] = timeString.split(":").map(Number);
  const combinedDateTime = set(date, { hours, minutes, seconds });
  return format(combinedDateTime, "dd MMM, yyyy h:mm a") ?? "-";
}

export function convertToAmPm(timeString: string) {
  // Parse the time string into a Date object
  if (!timeString) return "-";
  const parsedDate = parse(timeString, "HH:mm:ss", new Date());

  // Format the Date object into AM/PM format
  const formattedTime = format(parsedDate, "hh:mm a");

  return formattedTime;
}

export function convertToFormattedLocalTime(utcTimestamp: string): string {
  // Parse the ISO date string to a JavaScript Date object
  if (!utcTimestamp) return "-";

  const date = parseISO(utcTimestamp);

  // Format the date to the desired "h:mm a" format
  const formattedDate = format(date, "h:mm a");

  return formattedDate;
}

export function getPastDate(period: string): string {
  const today = new Date();
  let pastDate: Date;

  switch (period) {
    case "week":
      pastDate = sub(today, { weeks: 1 });
      break;
    case "month":
      pastDate = sub(today, { months: 1 });
      break;
    case "year":
      pastDate = sub(today, { years: 1 });
      break;
    default:
      throw new Error('Invalid period. Use "week", "month", or "year".');
  }

  return format(pastDate, "yyyy-MM-dd");
}

// generates [2024,2023,2022] if numYears is 3
export function generateYears(numYears: number): string[] {
  const currentYear = new Date();
  const years: string[] = [];

  for (let i = 0; i < numYears; i++) {
    years.push(format(subYears(currentYear, i), "yyyy"));
  }

  return years;
}
// generates [2024,2023,...0002,0003]
export function generateYearRange(endYear = new Date().getFullYear()) {
  const yearCodes = [];

  for (let year = endYear; year >= 1; year--) {
    yearCodes.push(year.toString().padStart(4, "0"));
  }

  return yearCodes;
}
