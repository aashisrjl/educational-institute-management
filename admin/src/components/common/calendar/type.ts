import { EventStatus } from "@sikaai/utils/enum/Calendar";

export type EventsType = {
  title: string;
  start: Date;
  end: Date;
  desc?: string;
  status?: keyof typeof EventStatus;
};
