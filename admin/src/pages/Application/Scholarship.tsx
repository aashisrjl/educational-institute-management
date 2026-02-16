import { Text } from "@chakra-ui/react";
import { BreadCrumb } from "@sikaai/components/common/breadCrumb";
import DataTable from "@sikaai/components/common/table";
import { useGetInitData } from "@sikaai/service/service-dashboard";
import { useGetScholarshipRequest } from "@sikaai/service/service-scholarship";
import TokenService, { Role } from "@sikaai/service/service-token";
import { formatDate } from "@sikaai/utils/date";
import { titleCase } from "@sikaai/utils/string";
import { useEffect, useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { CellProps } from "react-table";

export const ScholarshipRequest = () => {
  const { inst_type, id } = useParams() as { inst_type: string; id: string };
  const { data: tableData, isLoading: isDataLoading } =
    useGetScholarshipRequest({ id, type: inst_type });
  const { data: init } = useGetInitData();
  const navigate = useNavigate();
  const token = TokenService.getTokenDetails();

  const columns = useMemo(
    () => [
      {
        Header: "S.N.",
        accessor: (_: any, index: number) => `${index + 1}.`,
      },
      {
        Header: "Student's Name",
        accessor: "student_name",
      },
      {
        Header: "Scholarship Name",
        accessor: "scholarship_type",
      },
      {
        Header: "Email",
        accessor: "email",
      },
      {
        Header: "Parent's Name",
        accessor: "parent_name",
      },
      {
        Header: "Parent's Contact No.",
        accessor: "parent_contact",
      },

      {
        Header: "Address",
        accessor: "address",
      },
      {
        Header: "Applied At",
        accessor: "created_at",
        Cell: ({ row }: CellProps<{ created_at: string }>) => {
          const applied = row.original?.created_at;
          return <Text>{formatDate(applied)}</Text>;
        },
      },
    ],
    [tableData]
  );

  useEffect(() => {
    if (token && id && init?.id && token?.role !== Role.Admin) {
      if (id !== init.id.toString()) {
        navigate("/", { replace: true });
      }
    }
  }, [token, init, id]);

  return (
    <div>
      <BreadCrumb
        title={{
          name: `${
            token?.role !== Role.Admin ? init?.name : "Scholarship Request"
          } `,
          route: "",
        }}
        items={[
          {
            name: `${
              token?.role !== Role.Admin
                ? "Scholarship Request"
                : titleCase(inst_type)
            }`,
            route: ``,
          },
        ]}
      />
      <DataTable
        data={tableData || []}
        loading={isDataLoading}
        columns={columns}
        // onAction={onModalOpen}
        //   searchText={searchValue}
        //   setSearchValue={setSearchValue}
      />
    </div>
  );
};
