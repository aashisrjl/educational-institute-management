import { format, parse } from 'date-fns';

export const formattedDate = (date: Date) => {
  const month = date.getMonth() + 1;
  const today =
    date.getFullYear().toString() +
    '-' +
    (month < 10 ? '0' + month.toString() : month.toString()) +
    '-' +
    date.getDate().toString();
  return today;
};

export const getDuration = (startTime: string, endTime: string) => {
  const seconds_difference = secondsDifference(startTime, endTime);
  const hours = Math.floor(seconds_difference / 3600);
  const minutes = Math.floor((seconds_difference % 3600) / 60);
  const duration =
    hours > 0
      ? hours +
        ' ' +
        'hour' +
        `${minutes === 0 ? '' : ' ' + minutes + ' ' + 'min'}`
      : Math.round(minutes) + ' ' + 'min';

  return duration;
};

export const getFormattedTime = (timestamp: Date) => {
  return format(timestamp, 'hh:mm a');
};

export const secondsDifference = (startTime: string, endTime: string) => {
  const [starthours, startminutes, startseconds] = startTime
    .split(':')
    .map(Number);
  const [endhours, endminutes, endseconds] = endTime.split(':').map(Number);
  const start_time_seconds =
    starthours * 3600 + startminutes * 60 + startseconds;
  const end_time_seconds = endhours * 3600 + endminutes * 60 + endseconds;
  return end_time_seconds - start_time_seconds;
};

export const combineDateAndTime = (date: string, time: string) => {
  return new Date(date + 'T' + time);
};

export const convertToAmPm = (timeString: string) => {
  const parsedDate = parse(timeString, 'HH:mm:ss', new Date());
  const formattedTime = format(parsedDate, 'hh:mm:ss a');

  return formattedTime;
};
