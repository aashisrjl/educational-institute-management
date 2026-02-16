import { Badge, Box, Tooltip } from "@chakra-ui/react";
import { BreadCrumb } from "@sikaai/components/common/breadCrumb";
import DataTable from "@sikaai/components/common/table";
import { useInitData } from "@sikaai/context/index";
import { NAVIGATION_ROUTES } from "@sikaai/routes/routes.constant";
import { useGetApplyScholarship } from "@sikaai/service/service-scholarship";
import { pathWithTrailingSlash } from "@sikaai/translations/getPathWithTrailingSlash";
import { tableActionPermission } from "@sikaai/utils/constant";
import { titleCase } from "@sikaai/utils/string";
import { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { CellProps } from "react-table";

export const ApplicationRequest = () => {
  const { inst_type } = useParams() as { inst_type: string };
  const { data, isLoading } = useGetApplyScholarship(inst_type);
  const navigate = useNavigate();
  const initData = useInitData();

  const columns = useMemo(
    () => [
      {
        Header: "S.N.",
        accessor: (_: any, index: number) => `${index + 1}.`,
      },
      {
        Header: `${titleCase(inst_type)}'s Name`,
        accessor: "name",
      },
      {
        Header: "Address",
        accessor: "address",
      },
      {
        Header: "Total Scholarship Request",
        Cell: ({
          row,
        }: CellProps<{
          id: string;
          count_data: { scholarship_total_count: string };
        }>) => {
          const onViewScholarship = () => {
            navigate(
              pathWithTrailingSlash(NAVIGATION_ROUTES.SCHOLARSHIPREQUEST, {
                id: row?.original?.id,
                inst_type,
              })
            );
          };
          return (
            <Box>
              <Tooltip
                hasArrow
                color={"white"}
                label="View Scholarship List"
                fontSize="md"
              >
                <Badge
                  p={1.5}
                  colorScheme="orange"
                  borderRadius={"md"}
                  onClick={tableActionPermission({
                    permission: "read",
                    ActionFunction: onViewScholarship,
                    data: initData?.data?.permissions[
                      inst_type === "school"
                        ? "apply_request_school"
                        : "apply_request_college"
                    ],
                  })}
                  cursor={"pointer"}
                >
                  {row?.original?.count_data?.scholarship_total_count}{" "}
                  Scholarships
                </Badge>
              </Tooltip>
            </Box>
          );
        },
      },
      {
        Header: "Total Admission Request",
        Cell: ({
          row,
        }: CellProps<{
          id: string;

          count_data: { apply_request_total_count: string };
        }>) => {
          const onViewAdmission = () => {
            navigate(
              pathWithTrailingSlash(NAVIGATION_ROUTES.ADMISSIONREQUEST, {
                id: row?.original?.id,
                inst_type,
              })
            );
          };
          return (
            <Box>
              <Tooltip
                hasArrow
                color={"white"}
                label="View Admission List"
                fontSize="md"
              >
                <Badge
                  colorScheme="purple"
                  borderRadius={"md"}
                  p={1.5}
                  cursor={"pointer"}
                  onClick={tableActionPermission({
                    permission: "read",
                    ActionFunction: onViewAdmission,
                    data: initData?.data?.permissions[
                      inst_type === "school"
                        ? "apply_request_school"
                        : "apply_request_college"
                    ],
                  })}
                >
                  {row?.original?.count_data?.apply_request_total_count}{" "}
                  Admissions
                </Badge>
              </Tooltip>
            </Box>
          );
        },
      },
    ],
    [inst_type, data]
  );

  return (
    <div>
      <BreadCrumb
        title={{
          name: "Applications Request",
          route: "",
        }}
        items={[
          {
            name: `${titleCase(inst_type)}s`,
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
