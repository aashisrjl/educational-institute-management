import { VStack } from "@chakra-ui/react";
import moment from "moment";
import { useMemo } from "react";
import {
  Calendar,
  DateLocalizer,
  DateRange,
  momentLocalizer,
} from "react-big-calendar";
import "react-big-calendar/lib/css/react-big-calendar.css";
import { CustomEvent } from "./components/CustomEvent";
import { CustomDayHeader, TimeGutterHeader } from "./components/CustomHeader";
import { CustomToolbar } from "./components/CustomToolbar";
import "./style.css";
import { EventsType } from "./type";
import { EventStatus } from "@sikaai/utils/enum/Calendar";
import { sikaai_colors } from "@sikaai/theme/color";

const eventStyleGetter = (event: EventsType) => {
  const backgroundColor =
    event?.status === EventStatus.live
      ? sikaai_colors.info_100
      : event?.status === EventStatus.postponed
      ? sikaai_colors.warning_100
      : sikaai_colors.error_100;
  const color =
    event?.status === EventStatus.live
      ? sikaai_colors.info_500
      : event?.status === EventStatus.postponed
      ? sikaai_colors.warning_500
      : sikaai_colors.error_500;
  const style = {
    backgroundColor: backgroundColor,
    opacity: 0.8,
    color: color,
    border: "0px",
    display: "block",
    paddingLeft: "12px",
    paddingRight: "12px",
  };
  return {
    style: style,
  };
};

const dayRangeHeaderFormat = (
  { start, end }: DateRange,
  culture: string | undefined,
  local: DateLocalizer | undefined
) => {
  if (local) {
    return (
      local.format(start, "MMMM YYYY", culture) +
      local.format(
        end,
        local.eq(start, end, "month") ? " " : " - " + "MMMM YYYY",
        culture
      )
    );
  } else {
    return "";
  }
};

export const ReactCalendar = ({
  events,
  height,
}: {
  events: EventsType[];
  height?: number;
}) => {
  const localizer = momentLocalizer(moment);
  const { views } = useMemo(
    () => ({
      views: {
        week: true,
      },
    }),
    []
  );

  return (
    <VStack width={"100%"} overflowX={"auto"}>
      <Calendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        titleAccessor="title"
        style={{ height: height }}
        views={views}
        defaultView="week"
        formats={{ dayRangeHeaderFormat }}
        components={{
          header: CustomDayHeader,
          timeGutterHeader: TimeGutterHeader,
          toolbar: CustomToolbar,
          event: CustomEvent,
        }}
        eventPropGetter={eventStyleGetter}
      />
    </VStack>
  );
};
