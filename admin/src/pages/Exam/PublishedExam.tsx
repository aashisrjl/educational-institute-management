import { Stack, Box } from "@chakra-ui/react";
import { BreadCrumb } from "@sikaai/components/common/breadCrumb";
import DataTable from "@sikaai/components/common/table";
import TableActions from "@sikaai/components/common/table/TableActions";
import { NAVIGATION_ROUTES } from "@sikaai/routes/routes.constant";
import { useGetExamResults } from "@sikaai/service/service-exam";
import { sikaai_colors } from "@sikaai/theme/color";
import { useMemo, useState } from "react";
import { CellProps } from "react-table";
import { formatDate } from "@sikaai/utils/date";
import { generatePath, useNavigate } from "react-router-dom";

const PublishedExam = () => {
  const [searchValue, setSearchValue] = useState("");
  const navigate = useNavigate();

  const { data: examList, isLoading: examLoading } = useGetExamResults({
    is_published: true,
    search: searchValue,
  });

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
        Header: "Number of Students",
        accessor: "number_of_students",
      },

      {
        Header: "Exam Date",
        accessor: "exam_date",
        Cell: ({ row }: CellProps<{ exam_date: string }>) => {
          return formatDate(row?.original?.exam_date);
        },
      },

      {
        Header: "Publish Result Time",
        accessor: "scheduled_result_time",
        Cell: ({ row }: CellProps<{ scheduled_result_time: string }>) => {
          return formatDate(row?.original?.scheduled_result_time);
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
        Header: "Action",
        Cell: ({ row }: CellProps<{ id: string; type: string }>) => {
          return (
            <Stack alignItems={"flex-start"}>
              <TableActions
                onResultView={() => {
                  navigate(
                    generatePath(NAVIGATION_ROUTES.RESULT_DETAIL, {
                      exam_id: row?.original?.id,
                    }),
                    {
                      state: {
                        type: row?.original?.type,
                        is_published: "true",
                      },
                    }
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
          name: "Published Result",
          route: `${NAVIGATION_ROUTES.PUBLISHED_RESULT}`,
        }}
        items={[]}
      />

      <Box bgColor={sikaai_colors.white} p={4} borderRadius={"8px"}>
        <DataTable
          data={examList || []}
          loading={examLoading}
          columns={columns}
          isSearch
          // onAction={onModalOpen}
          searchText={searchValue}
          setSearchValue={setSearchValue}
        />
      </Box>
    </div>
  );
};

export default PublishedExam;
