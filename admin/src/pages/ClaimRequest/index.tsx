import {
  Box,
  Select,
  SimpleGrid,
  Stack,
  Text,
  useDisclosure,
} from "@chakra-ui/react";
import { WarningYellow } from "@sikaai/assets/svgs";
import { BreadCrumb } from "@sikaai/components/common/breadCrumb";
import ModalForm from "@sikaai/components/common/Modal/Modal";
import DataTable from "@sikaai/components/common/table";
import TableActions from "@sikaai/components/common/table/TableActions";
import FormControl from "@sikaai/components/form/FormControl";
import { useInitData } from "@sikaai/context/index";
import { api } from "@sikaai/service/service-api";
import {
  ClaimStatus,
  IClaimRequestDetail,
  updateClaimStatus,
  useDeleteClaimRequest,
  useGetClaimList,
  useGetSingleClaim,
} from "@sikaai/service/service-claimrequest";
import {
  isPermissionAvailable,
  tableActionPermission,
} from "@sikaai/utils/constant";
import { formatDate } from "@sikaai/utils/date";
import {
  ErrorResponseData,
  responseErrorHandler,
} from "@sikaai/utils/ErrorHandle";
import { getTypeId, titleCase } from "@sikaai/utils/string";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useQueryClient } from "react-query";
import { useLocation } from "react-router-dom";
import { CellProps } from "react-table";

const StatusColor = {
  approved: "green.200",
  rejected: "red.200",
  pending: "gray.200",
};

function ClaimStatusUpdate({
  entity_id,
  entity_type,
  id,
  onSuccess,
  initialValue,
  isDisabled,
  width = "100%",
}: {
  entity_id?: string;
  entity_type?: string;
  id?: string;
  initialValue: ClaimStatus;
  onSuccess: () => void;
  width?: string;
  isDisabled: boolean;
}) {
  const onSubmit = async (value: string) => {
    try {
      await updateClaimStatus({
        entity_id,
        entity_type,
        id: id ?? "",
        status: value as ClaimStatus,
      });
      onSuccess();
    } catch (error) {
      responseErrorHandler(error as ErrorResponseData);
    }
  };

  return (
    <Select
      width={width}
      height={"30px"}
      bg={StatusColor[initialValue]}
      borderColor={StatusColor[initialValue]}
      // color={attempt ? "green.600" : "red.600"}
      defaultValue={`${initialValue}`}
      onChange={e => {
        onSubmit(e.target.value);
      }}
      isDisabled={initialValue === "approved" || isDisabled}
    >
      <option value="approved">Accepted</option>
      <option value="pending"> Pending</option>
      <option value="rejected">Rejected</option>
    </Select>
  );
}

const ClaimRequest = () => {
  const { reset, register } = useForm<IClaimRequestDetail>();
  const location = useLocation();
  const [updateId, setUpdateId] = useState("");
  const { type } = getTypeId(location.pathname);
  const { data: tableData, isLoading: tableDataFetching } = useGetClaimList({
    entity_type: type,
  });
  const initData = useInitData();

  const { data: singleDetail, isLoading: singleClaimLoading } =
    useGetSingleClaim(updateId);
  const { mutateAsync: deleteMutation, isLoading: isDeleteLoading } =
    useDeleteClaimRequest();

  const {
    isOpen: isModalOpen,
    onOpen: onModalOpen,
    onClose: onModalClose,
  } = useDisclosure();

  const {
    isOpen: deleteOpen,
    onOpen: onDeleteOpen,
    onClose: onDeleteClose,
  } = useDisclosure();

  const onDeleteClaimRequest = async (id: string) => {
    try {
      await deleteMutation(id);
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };

  const queryClient = useQueryClient();
  const onSuccess = () => {
    queryClient.invalidateQueries(api.claimRequest.list);
  };

  const columns = useMemo(
    () => [
      {
        Header: "S.N.",
        accessor: (_: any, index: number) => `${index + 1}.`,
      },
      {
        Header: "Person Name",
        accessor: "full_name",
      },
      {
        Header: "Institution Name",
        accessor: "institution_name",
      },
      {
        Header: "Email",
        accessor: "official_email",
      },
      {
        Header: "Phone Number",
        accessor: "mobile_no",
      },
      {
        Header: "Request Date",
        Cell: ({ row }: CellProps<{ created_at: string }>) => {
          const date = row?.original?.created_at;
          return <Text>{formatDate(date, false)}</Text>;
        },
      },
      {
        Header: "Status",
        Cell: ({
          row,
        }: CellProps<{
          status: ClaimStatus;
          id: string;
          entity_id: string;
          is_claimed: boolean;
        }>) => {
          return (
            <ClaimStatusUpdate
              isDisabled={
                isPermissionAvailable({
                  permission: "update",
                  data: initData?.data?.permissions[
                    type === "school"
                      ? "claim_request_school"
                      : "claim_request_college"
                  ],
                })
                  ? row?.original.is_claimed
                  : true
              }
              initialValue={row?.original?.status}
              onSuccess={onSuccess}
              entity_id={row?.original?.entity_id}
              entity_type={type}
              id={row?.original?.id}
            />
          );
        },
      },
      {
        Header: "Action",
        Cell: ({
          row,
        }: CellProps<{ id: string; service_type: string; name: string }>) => {
          const onDelete = () => {
            setUpdateId(row.original?.id);
            onDeleteOpen();
          };
          const onView = () => {
            onModalOpen();
            setUpdateId(row?.original?.id);
          };

          return (
            <Stack alignItems={"flex-start"}>
              <TableActions
                onDelete={tableActionPermission({
                  ActionFunction: onDelete,
                  permission: "delete",
                  data: initData?.data?.permissions[
                    type === "school"
                      ? "claim_request_school"
                      : "claim_request_college"
                  ],
                })}
                onView={tableActionPermission({
                  ActionFunction: onView,
                  permission: "update",
                  data: initData?.data?.permissions[
                    type === "school"
                      ? "claim_request_school"
                      : "claim_request_college"
                  ],
                })}
              />
            </Stack>
          );
        },
      },
    ],
    [tableDataFetching, type]
  );

  const onCloseHandler = () => {
    onModalClose();
    onDeleteClose();
  };

  useEffect(() => {
    if (singleDetail) {
      reset({
        full_name: singleDetail.full_name,
        designation: singleDetail.designation,
        landline_no: singleDetail.landline_no,
        linked_in_url: singleDetail.linked_in_url,
        mobile_no: singleDetail.mobile_no,
        institution_name: singleDetail.institution_name,
        official_email: singleDetail.official_email,
      });
    }
  }, [singleDetail]);

  return (
    <div>
      <ModalForm
        isModalOpen={isModalOpen}
        title={"Details"}
        closeModal={onCloseHandler}
        resetButttonText={"Cancel"}
      >
        <Box mb={5}>
          <SimpleGrid gap={4} columns={2} mb={2}>
            <FormControl
              control={"input"}
              size="md"
              register={register}
              name={"full_name"}
              placeholder={"Full Name"}
              label={"Full Name"}
              isRequired
              borderRadius="6px"
              isDisabled
            />
            <FormControl
              control={"input"}
              size="md"
              register={register}
              name={"institution_name"}
              placeholder={"Institution Name"}
              label={"Institution Name"}
              isRequired
              borderRadius="6px"
              isDisabled
            />
            <FormControl
              control={"input"}
              size="md"
              register={register}
              name={"landline_no"}
              placeholder={"Landline Number"}
              label={"Landline Number"}
              isRequired
              borderRadius="6px"
              isDisabled
            />
            <FormControl
              control={"input"}
              size="md"
              register={register}
              name={"mobile_no"}
              placeholder={"Contact Number"}
              label={"Contact Number"}
              isRequired
              borderRadius="6px"
              isDisabled
              type="number"
              min={0}
              onWheel={(e: React.WheelEvent<HTMLInputElement>) =>
                e.target instanceof HTMLElement && e.target.blur()
              }
            />
            <FormControl
              control={"input"}
              size="md"
              register={register}
              name={"official_email"}
              placeholder={"Email"}
              label={"Email"}
              isRequired
              borderRadius="6px"
              isDisabled
            />
            <FormControl
              control={"input"}
              size="md"
              register={register}
              name={"designation"}
              placeholder={"Designation"}
              label={"Designation"}
              isRequired
              borderRadius="6px"
              isDisabled
            />
          </SimpleGrid>
          <FormControl
            control={"input"}
            size="md"
            register={register}
            name={"linked_in_url"}
            placeholder={"LinkedIn Profile URL"}
            label={"LinkedIn Profile URL"}
            isRequired
            borderRadius="6px"
            isDisabled
          />
          <Box my={3} width={"100%"}>
            <Text mb={2} fontWeight={"semibold"} fontSize={"lg"}>
              Status
            </Text>
            {!singleClaimLoading && (
              <ClaimStatusUpdate
                isDisabled={!!singleDetail?.is_claimed}
                initialValue={singleDetail?.status as ClaimStatus}
                onSuccess={onSuccess}
                entity_id={updateId}
                entity_type={type}
                width="50%"
              />
            )}
          </Box>
        </Box>
      </ModalForm>
      <ModalForm
        isModalOpen={deleteOpen}
        closeModal={onCloseHandler}
        resetButttonText={"Cancel"}
        submitButtonText={"Confirm"}
        isLoading={isDeleteLoading}
        modalSize="xs"
        footerJustify="space-between"
        submitHandler={() => onDeleteClaimRequest(updateId)}
      >
        <Box
          display={"flex"}
          alignItems={"center"}
          width={"100%"}
          flexDirection={"column"}
        >
          <WarningYellow />
          <Text fontSize={"24px"} fontWeight={"bold"}>
            Are you sure?
          </Text>
          <Text fontSize={"sm"} color={"gray"}>
            You will not be able to recover it.
          </Text>
        </Box>
      </ModalForm>
      <BreadCrumb
        title={{
          name: "Claim Request",
          route: "",
        }}
        items={[
          {
            name: `${titleCase(type)}`,
            route: ``,
          },
        ]}
      />

      <DataTable
        data={tableData || []}
        loading={tableDataFetching}
        columns={columns}
      />
    </div>
  );
};

export default ClaimRequest;
