import {
  Badge,
  Button,
  HStack,
  Text,
  useDisclosure,
  VStack,
} from "@chakra-ui/react";
import { EventStatus } from "@sikaai/utils/enum/Calendar";
import React from "react";
import { EventProps } from "react-big-calendar";
import ModalForm from "../../Modal/Modal";
import { EventsType } from "../type";

export const CustomEvent: React.FC<EventProps<EventsType>> = ({ event }) => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  return (
    <VStack h={"100%"} onClick={onOpen}>
      <ModalForm closeModal={onClose} isModalOpen={isOpen}>
        <VStack gap={6}>
          <Text fontSize={"2xl"} fontWeight={"bold"}>
            Join Class
          </Text>
          <VStack alignItems={"start"} width={"100%"}>
            <Badge
              py={2}
              rounded={"md"}
              px={3}
              display={"flex"}
              alignItems={"center"}
              gap={2}
              bg={
                event.status === EventStatus.live
                  ? "info.100"
                  : event.status === EventStatus.postponed
                  ? "warning.100"
                  : "error.100"
              }
            >
              <Text
                textTransform={"capitalize"}
                color={
                  event.status === EventStatus.live
                    ? "info_500"
                    : event.status === EventStatus.postponed
                    ? "warning_500"
                    : "error_500"
                }
              >
                {event.status}
              </Text>
            </Badge>
            <HStack width={"100%"} justifyContent={"space-between"}>
              <Text fontWeight={"bold"}>{event.title}</Text>
              <Text color={"secondaryColor"} fontSize={"sm"}>
                Dr Bijan Ghimire
              </Text>
            </HStack>
            <Text fontSize={"sm"}>{event.desc}</Text>
          </VStack>
          <HStack alignSelf={"end"} pb={6}>
            <Button px={3} variant={"light_red"}>
              Cancel
            </Button>
            <Button px={3}>Join Class</Button>
          </HStack>
        </VStack>
      </ModalForm>
      <Text noOfLines={2} lineHeight={1.5}>
        {event.title}
      </Text>
    </VStack>
  );
};
