import { Badge, Box, Text, Link as ChakraLink, Flex } from "@chakra-ui/react";
import DataTable from "@sikaai/components/common/table";
import { NAVIGATION_ROUTES } from "@sikaai/routes/routes.constant";
import { sikaai_colors } from "@sikaai/theme/color";
import { useMemo } from "react";
import { generatePath, Link } from "react-router-dom";
import { CellProps } from "react-table";

export const DashExamApproval = ({ data }: { data: any[] }) => {
  const examApprovalColumn = useMemo(
    () => [
      {
        Header: "Exam Name",
        Cell: ({
          row,
        }: CellProps<{ exam__name: string; exam__id: string }>) => {
          const name = row?.original?.exam__name;
          const id = row?.original?.exam__id;

          return (
            <Text
              textDecoration={"underline"}
              as={Link}
              to={generatePath(NAVIGATION_ROUTES.EXAM_REQUEST_PAGE, {
                exam_id: id,
              })}
            >
              {name}
            </Text>
          );
        },
      },
      {
        Header: "Status",
        Cell: ({ row }: CellProps<{ pending_count: number }>) => {
          const num =
            row?.original?.pending_count > 9
              ? "+9"
              : `${row?.original?.pending_count}`;
          return (
            <Badge
              p={1.5}
              color={sikaai_colors.primary_500}
              borderRadius={"md"}
              colorScheme="orange"
            >
              {num} Pending
            </Badge>
          );
        },
      },
    ],
    [data]
  );

  return (
    <Box p={5}>
      <Text fontSize={"xl"} fontWeight={"bold"}>
        Exam Approval
      </Text>
      <DataTable
        columns={examApprovalColumn}
        data={data?.slice(0, 5) || []}
        loading={false}
      />
      <Flex justifyContent={"flex-end"}>
        <ChakraLink
          as={Link}
          color={sikaai_colors.primary_500}
          textDecoration={"underline"}
          to={NAVIGATION_ROUTES.UPCOMING_EXAM}
        >
          View All
        </ChakraLink>
      </Flex>
    </Box>
  );
};
