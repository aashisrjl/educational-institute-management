import { Badge, Box, Flex, Text, VStack } from "@chakra-ui/react";
import { BreadCrumb } from "@sikaai/components/common/breadCrumb";
import DataTable from "@sikaai/components/common/table";
import { IExamResultDetail } from "@sikaai/service/service-exam";
import { sikaai_colors } from "@sikaai/theme/color";
import { convertToFormattedLocalTime, formatDate } from "@sikaai/utils/date";
import { ExamType } from "@sikaai/utils/enum/Subject";
import { useMemo, useState } from "react";
import { CellProps } from "react-table";

const OnlineResult = ({
  data,
  is_published,
}: {
  data: IExamResultDetail;
  is_published: boolean;
}) => {
  const [searchValue, setSearchValue] = useState("");

  const columns = useMemo(
    () => [
      {
        Header: "S.N.",
        accessor: (_: any, index: number) => `${index + 1}.`,
      },
      {
        Header: "Student ID",
        accessor: "student_id",
      },
      {
        Header: "Student Name",
        accessor: "student_name",
      },

      {
        Header: "Attendance",
        accessor: "has_attempted",
        Cell: ({ row }: CellProps<{ has_attempted: boolean }>) => {
          const has_attempted = row?.original?.has_attempted;
          return (
            <Badge
              colorScheme={has_attempted ? "green" : "red"}
              p={1.5}
              borderRadius={"6px"}
            >
              {has_attempted ? "Present" : "Absent"}
            </Badge>
          );
        },
      },

      {
        Header: "Result",
        accessor: "result_status",
        Cell: ({
          row,
        }: CellProps<{ result_status: boolean; has_attempted: boolean }>) => {
          const passed = row?.original?.result_status;

          if (!row?.original?.has_attempted) return "-";
          return !is_published ? (
            <Badge colorScheme="orange" p={1.5} borderRadius={"6px"}>
              Not Published
            </Badge>
          ) : (
            <Badge
              colorScheme={passed ? "green" : "red"}
              p={1.5}
              borderRadius={"6px"}
            >
              {passed ? "Passed" : "Failed"}
            </Badge>
          );
        },
      },

      {
        Header: "Exam Start Time",
        accessor: "start_time",
        Cell: ({ row }: CellProps<{ start_time: string }>) => {
          return convertToFormattedLocalTime(row?.original?.start_time ?? "");
        },
      },
      {
        Header: "Exam End Time",
        accessor: "submission_time",
        Cell: ({ row }: CellProps<{ submission_time: string }>) => {
          return convertToFormattedLocalTime(
            row?.original?.submission_time ?? ""
          );
        },
      },
      {
        Header: "Mark Obtained",
        accessor: "marks_obtained",
        Cell: ({ row }: CellProps<{ marks_obtained: string }>) => {
          return row?.original?.marks_obtained ?? "N/A";
        },
      },
    ],
    []
  );

  return (
    <div>
      {" "}
      <BreadCrumb
        items={[
          {
            name: is_published ? "Published" : "Unpublished",
            route: "",
          },
        ]}
        title={{
          name: "Online Result",
          route: "",
        }}
      />
      <Flex
        bgColor={sikaai_colors.white}
        mb={4}
        p={4}
        borderRadius={"7px"}
        justifyContent={"space-between"}
        fontSize={14}
        textAlign="center"
        color={sikaai_colors.gray_text}
      >
        <VStack>
          <Text>Exam Name</Text>
          <Text>{data?.exam_name}</Text>
        </VStack>
        <VStack>
          <Text>University Name</Text>
          <Text>{data?.university}</Text>
        </VStack>
        <VStack>
          <Text>Set Name</Text>
          <Text>{data?.question_set}</Text>
        </VStack>
        <VStack>
          <Text>Total Number of Students</Text>
          <Text>{data?.count}</Text>
        </VStack>
        <VStack>
          <Text>Examination Date</Text>
          <Text>{formatDate(data?.exam_date ?? "", false)}</Text>
        </VStack>
        <VStack>
          <Text>Exam Type</Text>
          <Text>{ExamType[data?.exam_type as keyof typeof ExamType]}</Text>
        </VStack>
      </Flex>
      <Box bgColor={sikaai_colors.white} p={4} borderRadius={"8px"}>
        <DataTable
          data={data?.exam_student_results || []}
          loading={false}
          columns={columns}
          toCSV
          CSVName={`${data?.exam_name}`}
          isSearch
          searchText={searchValue}
          setSearchValue={setSearchValue}
        />
      </Box>
    </div>
  );
};

export default OnlineResult;
