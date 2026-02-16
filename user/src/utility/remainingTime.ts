import { intervalToDuration } from 'date-fns';
export const remainingTime = ({
  startTime,
  endTime,
}: {
  startTime: Date;
  endTime: Date;
}) => {
  const { months, days, hours, minutes } = intervalToDuration({
    start: startTime,
    end: endTime,
  });

  const remainingTimeText = months
    ? 'More than one month'
    : days
      ? `${days} days ${hours} hours ${minutes} minutes`
      : hours
        ? `${hours} hours ${minutes} minutes`
        : minutes
          ? ` ${minutes} minutes`
          : 'Less than a minute';
  return remainingTimeText;
};
