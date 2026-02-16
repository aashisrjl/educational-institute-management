import { Flex } from "@chakra-ui/react";
import { NodataFoundIcon } from "@sikaai/assets/svgs";

const NoData = () => {
  return (
    <Flex justifyContent={"center"} alignItems={"center"} p={38}>
      <NodataFoundIcon />
    </Flex>
  );
};
export default NoData;
