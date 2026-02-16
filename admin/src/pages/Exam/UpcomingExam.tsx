import { Stack, Box } from "@chakra-ui/react";
import { BreadCrumb } from "@sikaai/components/common/breadCrumb";
import DataTable from "@sikaai/components/common/table";
import TableActions from "@sikaai/components/common/table/TableActions";
import { NAVIGATION_ROUTES } from "@sikaai/routes/routes.constant";
import { useGetUpcomingExam } from "@sikaai/service/service-exam";
import { sikaai_colors } from "@sikaai/theme/color";
import { useMemo, useState } from "react";
import { CellProps } from "react-table";
import { convertToAmPm, formatDate } from "@sikaai/utils/date";
import { generatePath, useNavigate } from "react-router-dom";

const UpcomingExam = () => {
  const [searchValue, setSearchValue] = useState("");
  const navigate = useNavigate();

  const { data: examList, isLoading: examLoading } =
    useGetUpcomingExam(searchValue);

  const columns = useMemo(
    () => [
      {
        Header: "S.N.",
        accessor: (_: any, index: number) => `${index + 1}.`,
      },
      {
        Header: "Examination",
        accessor: "name",
      },
      {
        Header: "Admission Test ID",
        accessor: "admission_test_details.code",
      },
      {
        Header: "Exam Date",
        accessor: "date",
      },
      {
        Header: "Start Time",
        accessor: "start_time",

        Cell: ({ row }: CellProps<{ start_time: string }>) => {
          return convertToAmPm(row?.original?.start_time ?? "");
        },
      },

      {
        Header: "End Time",
        accessor: "end_time",

        Cell: ({ row }: CellProps<{ end_time: string }>) => {
          return convertToAmPm(row?.original?.end_time ?? "");
        },
      },
      {
        Header: "Exam Type",
        accessor: "type",
        Cell: ({ row }: CellProps<{ type: string }>) => {
          return row?.original?.type === "ph" ? "Physical" : "Online";
        },
      },
      {
        Header: "Scheduled Result Time",
        accessor: "scheduled_result_time",
        Cell: ({ row }: CellProps<{ scheduled_result_time: string }>) => {
          return formatDate(row?.original?.scheduled_result_time);
        },
      },

      {
        Header: "Action",
        Cell: ({
          row,
        }: CellProps<{ id: string; service_type: string; name: string }>) => {
          return (
            <Stack alignItems={"flex-start"}>
              <TableActions
                onRequestView={() => {
                  navigate(
                    generatePath(NAVIGATION_ROUTES.EXAM_REQUEST_PAGE, {
                      exam_id: row?.original?.id,
                    })
                  );
                }}
              />
            </Stack>
          );
        },
      },
    ],
    []
  );

  return (
    <div>
      <BreadCrumb
        title={{
          name: "Upcoming Exam",
          route: `${NAVIGATION_ROUTES.UPCOMING_EXAM}`,
        }}
        items={[]}
      />

      <Box bgColor={sikaai_colors.white} p={4} borderRadius={"8px"}>
        <DataTable
          data={examList || []}
          loading={examLoading}
          columns={columns}
          // onAction={onModalOpen}
          isSearch
          searchText={searchValue}
          setSearchValue={setSearchValue}
        />
      </Box>
    </div>
  );
};

export default UpcomingExam;
