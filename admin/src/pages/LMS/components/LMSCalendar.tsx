import { Box, HStack, Text, VStack } from "@chakra-ui/react";
import { ReactCalendar } from "@sikaai/components/common/calendar";
import { sikaai_colors } from "@sikaai/theme/color";
import { EventStatus } from "@sikaai/utils/enum/Calendar";

type EventsType = {
  title: string;
  start: Date;
  end: Date;
  desc?: string;
  status?: keyof typeof EventStatus;
};

const events: EventsType[] = [
  {
    title: "Introduction to BBA",
    start: new Date(2024, 8, 27, 0, 0, 0),
    end: new Date(2024, 8, 27, 1, 0, 0),
    status: "live",
  },
  {
    title: "Introduction to BSC",
    start: new Date(2024, 8, 26, 2, 0, 0),
    end: new Date(2024, 8, 26, 3, 0, 0),
    status: "postponed",
  },
  {
    title: "Introduction to BBS",
    desc: "Lorem ipsum dolor sit amet, sed nulla ante amet, elementum tincidunt arcu sed laoreet, natoque ac eget imperdiet. Ac scelerisque nibh dolores ",
    start: new Date(2024, 8, 27, 3, 0, 0),
    end: new Date(2024, 8, 27, 4, 0, 0),
    status: "cancelled",
  },
];

export const LMSCalendar = () => {
  return (
    <VStack>
      <VStack width={"100%"} overflowX={"auto"}>
        <ReactCalendar events={events} height={650} />
      </VStack>
      <HStack gap={6} fontSize={"sm"}>
        <HStack>
          <Box boxSize={3} bg={sikaai_colors.warning_500} rounded={"full"} />
          <Text>Postponed</Text>
        </HStack>
        <HStack>
          <Box boxSize={3} bg={sikaai_colors.info_500} rounded={"full"} />
          <Text>Live Now</Text>
        </HStack>
        <HStack>
          <Box boxSize={3} bg={sikaai_colors.error_500} rounded={"full"} />
          <Text>Cancelled</Text>
        </HStack>
      </HStack>
    </VStack>
  );
};
