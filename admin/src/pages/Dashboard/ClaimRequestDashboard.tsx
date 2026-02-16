import {
  Box,
  Link as ChakraLink,
  Flex,
  Tab,
  TabList,
  Tabs,
  Text,
} from "@chakra-ui/react";
import DataTable from "@sikaai/components/common/table";
import { useInitData } from "@sikaai/context/index";
import { NAVIGATION_ROUTES } from "@sikaai/routes/routes.constant";
import { useGetClaimList } from "@sikaai/service/service-claimrequest";
import { sikaai_colors } from "@sikaai/theme/color";
import { isPermissionAvailable } from "@sikaai/utils/constant";
import { claimRequestPermission } from "@sikaai/utils/enum/Subject";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

const Entitylist = {
  0: "school",
  1: "college",
};

export const ClaimRequestDashboard = () => {
  const [index, setIndex] = useState(0);

  const initData = useInitData();

  const permissions = isPermissionAvailable({
    data: initData?.data?.permissions[
      claimRequestPermission[Entitylist[index as keyof typeof Entitylist]]
    ],
    permission: "read",
  });

  const { data: claimData, isLoading: claimLoading } = useGetClaimList({
    entity_type: Entitylist[index as keyof typeof Entitylist],
    isDisabled: !permissions,
  });

  const claimColumn = useMemo(
    () => [
      {
        Header: "Focal Person's Name",
        accessor: "full_name",
      },
      {
        Header: "Institution Name",
        accessor: "institution_name",
      },
    ],
    [claimLoading]
  );

  return (
    <Box p={5}>
      <Tabs variant="soft-rounded" defaultIndex={0} onChange={setIndex}>
        <Flex justifyContent={"space-between"}>
          <Text fontSize={"xl"} fontWeight={"bold"}>
            Claim Request
          </Text>
          <TabList
            borderRadius={"full"}
            as={Flex}
            justifyContent={"end"}
            backgroundColor={"gray.100"}
          >
            <Tab
              _selected={{
                bg: sikaai_colors.primary_500,
                color: "white",
              }}
            >
              School
            </Tab>
            <Tab
              _selected={{
                bg: sikaai_colors.primary_500,
                color: "white",
              }}
            >
              College
            </Tab>
          </TabList>
        </Flex>
      </Tabs>

      <DataTable
        columns={claimColumn}
        data={claimData?.slice(0, 4) || []}
        loading={claimLoading}
      />

      <Flex justifyContent={"flex-end"}>
        <ChakraLink
          as={Link}
          color={sikaai_colors.primary_500}
          textDecoration={"underline"}
          to={
            Entitylist[index as keyof typeof Entitylist] === "college"
              ? NAVIGATION_ROUTES.CLAIMCOLLEGE
              : NAVIGATION_ROUTES.CLAIMSCHOOL
          }
        >
          View All
        </ChakraLink>
      </Flex>
    </Box>
  );
};
