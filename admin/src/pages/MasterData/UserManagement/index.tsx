import { BreadCrumb } from "@sikaai/components/common/breadCrumb";
import DataTable from "@sikaai/components/common/table";
import Switch from "@sikaai/components/switch";
import { useInitData } from "@sikaai/context/index";
import { NAVIGATION_ROUTES } from "@sikaai/routes/routes.constant";
import {
  useGetStudentList,
  useUpdateStatus,
} from "@sikaai/service/service-students";
import { isPermissionAvailable } from "@sikaai/utils/constant";
import { useState } from "react";
import { CellProps } from "react-table";
import ExportUsers from "./ExportUsers";

const User_Management = () => {
  const [pageParams, setPageParams] = useState({
    search: "",
    page: 1,
    limit: 20,
  });

  const initData = useInitData();

  const pageChange = (page: number) => {
    setPageParams({ ...pageParams, page });
  };
  const pageSizeChange = (limit: number) =>
    setPageParams({ ...pageParams, limit, page: 1 });
  const { data: studentData } = useGetStudentList({
    search: pageParams.search,
    page: pageParams.page,
    page_size: pageParams.limit,
  });
  const { mutateAsync: updateStatus } = useUpdateStatus();

  const columns = [
    {
      Header: "S.N.",
      accessor: (_: any, index: number) =>
        `${(pageParams.page - 1) * pageParams.limit + (index + 1)}.`,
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
      Header: "Previous Institution",
      accessor: "previous_institution",
      Cell: ({ row }: CellProps<{ previous_institution: string }>) => {
        const date = row.original?.previous_institution;
        return date ?? "-";
      },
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
    ...(isPermissionAvailable({
      permission: "update",
      data: initData?.data?.permissions["user_management"],
    })
      ? [
          {
            Header: "Status",
            Cell: ({ row }: CellProps<{ user: string; active: boolean }>) => {
              return (
                <Switch
                  value={row.original?.active}
                  toggleSwitch={e =>
                    handleSwitchChange(e.target.checked, row.original?.user)
                  }
                />
              );
            },
          },
        ]
      : []),
  ];

  const handleSwitchChange = async (switchdata: boolean, id: string) => {
    const filterData =
      studentData && studentData?.results?.find(item => item.user === +id);

    if (filterData) {
      await updateStatus({
        id: String(filterData?.user),
        is_active: switchdata,
      });
    }
  };

  return (
    <>
      <BreadCrumb
        title={{
          name: `User Management`,
          route: NAVIGATION_ROUTES.USER_MANAGEMENT,
        }}
        items={[]}
      />

      <ExportUsers count={studentData?.count} />

      <DataTable
        columns={columns}
        data={studentData?.results || []}
        isSearch
        searchText={pageParams.search}
        setSearchValue={searchText =>
          setPageParams({ ...pageParams, search: searchText })
        }
        paginationProps={{
          queryPageIndex: pageParams.page,
          queryPageSize: pageParams.limit,
          totalCount: studentData?.count ?? 0,
          pageChange: pageChange,
          pageSizeChange: pageSizeChange,
        }}
      />
    </>
  );
};

export default User_Management;
