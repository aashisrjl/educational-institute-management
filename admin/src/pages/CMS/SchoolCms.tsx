import { Box, Spinner, Stack, Text } from "@chakra-ui/react";
import { BreadCrumb } from "@sikaai/components/common/breadCrumb";
import TableActions from "@sikaai/components/common/table/TableActions";
import { NAVIGATION_ROUTES } from "@sikaai/routes/routes.constant";
import { useMemo, useState } from "react";
import { CellProps } from "react-table";
import { getDescription } from "@sikaai/utils/DescriptionText";
import { sikaai_colors } from "@sikaai/theme/color";

import { useGetSchoolList } from "@sikaai/service/service-school";

import { formatDate } from "@sikaai/utils/date";
import { generatePath, useNavigate } from "react-router-dom";
import DataTable from "@sikaai/components/common/table";

const SchoolPage = () => {
  const [searchValue, setSearchValue] = useState("");
  const navigate = useNavigate();

  // React queries
  const { data: tableData, isFetching: tableDataFetching } = useGetSchoolList({
    enabled: true,
    search: searchValue,
    school_type: "cms",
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
        Header: "Address",
        accessor: "address",
      },
      {
        Header: "Contact Number",
        accessor: "school_detail.contact_no",
      },

      {
        Header: "Established Date",
        Cell: ({
          row: { original },
        }: CellProps<{ school_detail: { estd_date: string } }>) => {
          if (!original?.school_detail) return "-";
          const date = formatDate(original.school_detail.estd_date, false);
          return <Text>{date}</Text>;
        },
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
        }: CellProps<{
          id: string;
          service_type: string;
          name: string;
          slug: string;
        }>) => {
          const onView = () => {
            navigate(
              generatePath(NAVIGATION_ROUTES.CMSDETAIL, {
                institution: "school",
                inst_id: row?.original?.slug,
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
            name: "School Data",
            route: `${NAVIGATION_ROUTES.SCHOOL_LIST}`,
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

export default SchoolPage;
