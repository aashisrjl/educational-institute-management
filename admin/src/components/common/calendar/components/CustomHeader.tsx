import { Text, VStack } from "@chakra-ui/react";
import { sikaai_colors } from "@sikaai/theme/color";
import { format, isToday } from "date-fns";

export const CustomDayHeader = ({ date }: { label: string; date: Date }) => {
  return (
    <VStack color={"gray.500"}>
      <Text
        fontWeight={isToday(date) ? "bold" : 400}
        fontSize={"md"}
        color={isToday(date) ? "black" : "gray.500"}
      >
        {format(new Date(date), "eeee")}
      </Text>
      <Text
        bg={isToday(date) ? sikaai_colors.primary_500 : "transparent"}
        color={isToday(date) ? "white" : "black"}
        py={1}
        px={3}
        rounded={"sm"}
      >
        {format(new Date(date), "dd")}
      </Text>
    </VStack>
  );
};

export const TimeGutterHeader = () => {
  return (
    <VStack width={32} color={"gray.500"}>
      <Text fontWeight={"bold"}>TIME / DATE</Text>
    </VStack>
  );
};
