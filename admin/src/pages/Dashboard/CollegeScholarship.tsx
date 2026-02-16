import { Box, Flex, Select, Text } from "@chakra-ui/react";
import DataTable from "@sikaai/components/common/table";
import { IApplyRequest, IScholarship } from "@sikaai/service/service-dashboard";
import { formatDate } from "@sikaai/utils/date";
import { titleCase } from "@sikaai/utils/string";
import { useMemo, useState } from "react";
import { CellProps } from "react-table";

export const CollegeScholarship = ({
  applyrequest,
  scholarship,
}: {
  applyrequest?: IApplyRequest[];
  scholarship?: IScholarship[];
}) => {
  const [state, setState] = useState("scholarship");
  const scholarShipColumn = useMemo(
    () => [
      {
        Header: "Student Name",
        accessor: "student_name",
      },

      {
        Header: "Scholarship Title",
        accessor: "scholarship_type",
      },
      {
        Header: "Applied Date",
        accessor: "date",
        Cell: ({ row }: CellProps<{ created_at: string }>) => {
          const date = formatDate(row?.original?.created_at, false);
          return <Text>{date}</Text>;
        },
      },
    ],
    [scholarship]
  );
  const applyColumn = useMemo(
    () => [
      {
        Header: "Student's Name",
        accessor: "full_name",
      },
      {
        Header: "Parent's Name",
        accessor: "parent_name",
      },
      {
        Header: "Parent's Phone Number",
        accessor: "parent_phone_number",
      },
      {
        Header: "Email",
        accessor: "email",
      },
      {
        Header: "Applied Date",
        accessor: "created_at",
        Cell: ({ row }: CellProps<{ created_at: string }>) => {
          const date = row.original?.created_at;
          return formatDate(date);
        },
      },
    ],
    [applyrequest]
  );
  return (
    <Box bg="white" p={4} mt={4}>
      <Flex justifyContent={"space-between"}>
        <Text fontSize={"lg"} fontWeight={"bold"}>
          {titleCase(state)} Applicants
        </Text>
        <Select maxW={"300px"} onChange={value => setState(value.target.value)}>
          <option selected value="scholarship">
            Scholarship Applicants
          </option>
          <option value="apply">Apply Request</option>
        </Select>
      </Flex>
      {state === "apply" ? (
        <DataTable columns={applyColumn} data={applyrequest || []} />
      ) : (
        <DataTable columns={scholarShipColumn} data={scholarship || []} />
      )}
    </Box>
  );
};
