import { Box, Spinner, Stack } from "@chakra-ui/react";
import { BreadCrumb } from "@sikaai/components/common/breadCrumb";
import DataTable from "@sikaai/components/common/table";
import TableActions from "@sikaai/components/common/table/TableActions";
import { NAVIGATION_ROUTES } from "@sikaai/routes/routes.constant";
import { useGetCourseList } from "@sikaai/service/sikaai-course";
import { sikaai_colors } from "@sikaai/theme/color";
import { getDescription } from "@sikaai/utils/DescriptionText";
import { useMemo, useState } from "react";
import { generatePath, useNavigate } from "react-router-dom";
import { CellProps } from "react-table";

const CourseCMS = () => {
  const [searchValue, setSearchValue] = useState("");
  const navigate = useNavigate();

  // React queries
  const { data: tableData, isFetching: tableDataFetching } = useGetCourseList({
    enabled: true,
    search: searchValue,
    course_type: "cms",
  });

  // React queries end

  const columns = useMemo(
    () => [
      {
        Header: "S.N.",
        accessor: (_: any, index: number) => `${index + 1}.`,
      },
      {
        Header: "Name",
        accessor: "name",
      },
      {
        Header: "Code",
        accessor: "code",
      },
      {
        Header: "University",
        accessor: "university_name",
      },

      {
        Header: "Description",
        accessor: "description",
        Cell: ({ value }: { value: string }) => {
          return getDescription(value);
        },
      },

      {
        Header: "Action",
        Cell: ({
          row,
        }: CellProps<{ id: string; service_type: string; name: string }>) => {
          const onView = () => {
            navigate(
              generatePath(NAVIGATION_ROUTES.CMSCOURSEDETAIL, {
                course_id: row?.original?.id,
              }),
              {
                state: {
                  name: row?.original?.name,
                },
              }
            );
          };

          return (
            <Stack alignItems={"flex-start"}>
              <TableActions onView={onView} />
            </Stack>
          );
        },
      },
    ],
    [tableDataFetching]
  );

  tableDataFetching && <Spinner />;

  return (
    <>
      <BreadCrumb
        title={{
          name: "CMS",
          route: "",
        }}
        items={[
          {
            name: "Course Data",
            route: `${NAVIGATION_ROUTES.COURSE_LIST}`,
          },
        ]}
      />
      <Box bgColor={sikaai_colors.white} p={4} borderRadius={"8px"}>
        <DataTable
          data={tableData || []}
          loading={tableDataFetching}
          columns={columns}
          searchText={searchValue}
          setSearchValue={setSearchValue}
          isSearch
        />
      </Box>
    </>
  );
};

export default CourseCMS;
