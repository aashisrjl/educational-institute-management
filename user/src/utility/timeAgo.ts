// src/timeAgo.ts
import { formatDistanceToNowStrict } from 'date-fns';

export const formatTimeAgo = (date: string): string => {
  const distance = formatDistanceToNowStrict(new Date(date), {
    addSuffix: false,
  });

  const [value, unit] = distance.split(' ');

  switch (unit) {
    case 'second':
    case 'seconds':
      return `${value}s`;
    case 'minute':
    case 'minutes':
      return `${value}m`;
    case 'hour':
    case 'hours':
      return `${value}h`;
    case 'day':
    case 'days':
      return `${value}d`;
    case 'week':
    case 'weeks':
      return `${value}w`;
    case 'month':
    case 'months':
      return `${value}mo`;
    case 'year':
    case 'years':
      return `${value}y`;
    default:
      return distance;
  }
};
