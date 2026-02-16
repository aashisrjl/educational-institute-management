import { BreadCrumb } from "@sikaai/components/common/breadCrumb";
import { NAVIGATION_ROUTES } from "@sikaai/routes/routes.constant";
import { useMemo, useState } from "react";
import { generatePath, useNavigate } from "react-router-dom";
import { Stack, useDisclosure } from "@chakra-ui/react";
import TableActions from "@sikaai/components/common/table/TableActions";
import { useGetAllUniversityList } from "@sikaai/service/service-university";
import { CellProps } from "react-table";
import DataTable from "@sikaai/components/common/table";

export const UniversityCms = () => {
  const [searchValue, setSearchValue] = useState("");
  const navigate = useNavigate();

  const { onOpen: onModalOpen } = useDisclosure();

  // React queries
  const { data: tableData, isFetching: tableDataFetching } =
    useGetAllUniversityList({
      enabled: true,
      search: searchValue,
      university_type: "cms",
    });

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
                institution: "university",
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

  return (
    <div>
      <BreadCrumb
        title={{
          name: "CMS",
          route: "",
        }}
        items={[
          {
            name: "Univeristy",
            route: ``,
          },
        ]}
      />

      <DataTable
        data={tableData || []}
        loading={tableDataFetching}
        columns={columns}
        onAction={onModalOpen}
        searchText={searchValue}
        setSearchValue={setSearchValue}
        isSearch
      />
    </div>
  );
};
