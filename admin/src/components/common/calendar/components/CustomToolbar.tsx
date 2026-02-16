import { ArrowLeftIcon, ArrowRightIcon } from "@chakra-ui/icons";
import { Button, HStack, IconButton, Text } from "@chakra-ui/react";
import { sikaai_colors } from "@sikaai/theme/color";

export const CustomToolbar = ({
  label,
  onNavigate,
}: {
  label: string;
  onNavigate: (action: "TODAY" | "PREV" | "NEXT") => void;
  onView: (view: "month" | "week" | "day" | "agenda") => void;
}) => {
  return (
    <HStack gap={4}>
      <HStack>
        <IconButton
          icon={<ArrowLeftIcon />}
          aria-label="previous"
          size={"xs"}
          rounded={"sm"}
          bg={sikaai_colors.light_primary}
          color={sikaai_colors.primary_500}
          onClick={() => onNavigate("PREV")}
        />
        <Button
          size={"xs"}
          rounded={"sm"}
          py={1}
          fontWeight={500}
          bg={sikaai_colors.light_primary}
          color={sikaai_colors.primary_500}
          onClick={() => onNavigate("TODAY")}
        >
          Today
        </Button>
        <IconButton
          icon={<ArrowRightIcon />}
          aria-label="next"
          size={"xs"}
          rounded={"sm"}
          bg={sikaai_colors.light_primary}
          color={sikaai_colors.primary_500}
          onClick={() => onNavigate("NEXT")}
        />
      </HStack>
      <Text fontSize={"sm"} fontWeight={500}>
        {label}
      </Text>
    </HStack>
  );
};
