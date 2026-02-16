import { BreadCrumb } from "@sikaai/components/common/breadCrumb";
import DataTable from "@sikaai/components/common/table";
import { useGetInitData } from "@sikaai/service/service-dashboard";
import { useGetAdmissionRequest } from "@sikaai/service/service-scholarship";
import TokenService, { Role } from "@sikaai/service/service-token";
import { titleCase } from "@sikaai/utils/string";
import { useEffect, useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";

export const AdmissionRequest = () => {
  const { inst_type, id } = useParams() as { inst_type: string; id: string };
  const { data, isLoading } = useGetAdmissionRequest({ type: inst_type, id });
  const { data: init } = useGetInitData();
  const token = TokenService.getTokenDetails();
  const navigate = useNavigate();

  const columns = useMemo(
    () => [
      {
        Header: "S.N.",
        accessor: (_: any, index: number) => `${index + 1}.`,
      },
      {
        Header: "Name",
        accessor: "full_name",
      },
      {
        Header: "Email",
        accessor: "email",
      },
      {
        Header: "Phone No.",
        accessor: "student_phone_number",
      },
      {
        Header: "Address",
        accessor: "student_address",
      },
      {
        Header: `Previous Institution`,
        accessor: "student_previous_institution",
      },
      {
        Header: `Parent's Name`,
        accessor: "parent_name",
      },

      {
        Header: "Course Name",
        accessor: "classification_title",
      },
      {
        Header: `Parent's Contact Number`,
        accessor: "parent_phone_number",
      },
    ],
    [inst_type, data]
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
            token?.role !== Role.Admin ? init?.name : "Admission Request"
          } `,
          route: "",
        }}
        items={[
          {
            name: `${
              token?.role !== Role.Admin
                ? "Admission Request"
                : titleCase(inst_type)
            }`,
            route: ``,
          },
        ]}
      />
      <DataTable
        data={data || []}
        loading={isLoading}
        columns={columns}
        // onAction={onModalOpen}
        //   searchText={searchValue}
        //   setSearchValue={setSearchValue}
      />
    </div>
  );
};
