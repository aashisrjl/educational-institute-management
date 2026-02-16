import { Box, Flex, Tab, TabList, Tabs, Text } from "@chakra-ui/react";
import DataTable from "@sikaai/components/common/table";
import { useGetStudent } from "@sikaai/service/service-dashboard";
import { sikaai_colors } from "@sikaai/theme/color";
import { getPastDate } from "@sikaai/utils/date";
import { format } from "date-fns";
import { useMemo, useState } from "react";
import { CellProps } from "react-table";

const filterRange = {
  0: "week",
  1: "month",
  2: "year",
};

const getFilterString = (period: string) => {
  const start_date = getPastDate(period);
  return `?start_date=${start_date}&end_date=${format(
    new Date(),
    "yyyy-MM-dd"
  )}`;
};

export const RecentOnboard = () => {
  const [index, setIndex] = useState(0);

  const { data: studentDetails = [], isFetching } = useGetStudent(
    getFilterString(filterRange[index as keyof typeof filterRange])
  );
  const [searchValue, setSearchValue] = useState("");

  const columns = useMemo(
    () => [
      {
        Header: "S.N.",
        accessor: (_: any, index: number) => `${index + 1}.`,
      },
      {
        Header: "Full name",
        accessor: "full_name",
      },
      {
        Header: "Email",
        accessor: "email",
      },
      {
        Header: "Address",
        accessor: "address",
      },
      {
        Header: "Phone Number",
        accessor: "phone_number",
      },

      {
        Header: "Date",
        accessor: "created_at",
        Cell: ({ row }: CellProps<{ created_at: string }>) => {
          const date = row.original?.created_at?.substring(0, 10);
          return date;
        },
      },
    ],
    []
  );

  return (
    <Box background={sikaai_colors.white} borderRadius={12} p={1} mt={4}>
      <Tabs variant="soft-rounded" defaultIndex={0} onChange={setIndex}>
        <Flex justifyContent={"space-between"}>
          <Text
            fontWeight={"bold"}
            color={sikaai_colors.gray_text}
            p={"16px 16px 4px 16px"}
          >
            Recent Student Onboard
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
              Weekly
            </Tab>
            <Tab
              _selected={{
                bg: sikaai_colors.primary_500,
                color: "white",
              }}
            >
              Monthly
            </Tab>
            <Tab
              _selected={{
                bg: sikaai_colors.primary_500,
                color: "white",
              }}
            >
              Yearly
            </Tab>
          </TabList>
        </Flex>
      </Tabs>

      <DataTable
        data={studentDetails || []}
        columns={columns}
        loading={isFetching}
        searchText={searchValue}
        setSearchValue={setSearchValue}
      />
    </Box>
  );
};
