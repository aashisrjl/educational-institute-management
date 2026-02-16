import {
  Badge,
  Box,
  Button,
  Flex,
  Stack,
  Text,
  useDisclosure,
  VStack,
} from "@chakra-ui/react";
import { BreadCrumb } from "@sikaai/components/common/breadCrumb";
import ModalForm from "@sikaai/components/common/Modal/Modal";
import DataTable from "@sikaai/components/common/table";
import TableActions from "@sikaai/components/common/table/TableActions";
import FormControl from "@sikaai/components/form/FormControl";
import { NAVIGATION_ROUTES } from "@sikaai/routes/routes.constant";
import {
  useBulkUpdateRequest,
  useGetExamRequest,
  useGetExamRequestDetail,
  useUpdateExamRequest,
} from "@sikaai/service/service-exam";
import { sikaai_colors } from "@sikaai/theme/color";
import { formatDate } from "@sikaai/utils/date";
import { ExamApproval, ExamType } from "@sikaai/utils/enum/Subject";
import { getKeyByValue } from "@sikaai/utils/string";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useParams } from "react-router-dom";
import { CellProps } from "react-table";
import {
  isPermissionAvailable,
  tableActionPermission,
} from "@sikaai/utils/constant";
import { useInitData } from "@sikaai/context/index";

const ExamRequestPage = () => {
  const [searchValue, setSearchValue] = useState("");
  const { exam_id } = useParams();
  const [updateId, setUpdateId] = useState("");
  const formMethods = useForm<{ is_approved: string; remarks: string }>();
  const [selectedRowIds, setSelectedRowIds] = useState([]);

  const {
    isOpen: isModalOpen,
    onOpen: onModalOpen,
    onClose: onModalClose,
  } = useDisclosure();

  const {
    isOpen: confirmOpen,
    onOpen: onConfirmOpen,
    onClose: onConfirmClose,
  } = useDisclosure();

  const { data: examRequest, isLoading: examRequestLoading } =
    useGetExamRequest(exam_id ?? "");

  const { mutateAsync: updateRequest, isLoading } = useUpdateExamRequest();
  const { mutateAsync: bulkUpdate, isLoading: bulkUpdateLoading } =
    useBulkUpdateRequest();
  const { data: singleDetail } = useGetExamRequestDetail(updateId);
  const onUpdate = async ({
    is_approved,
    remarks,
  }: {
    is_approved: string;
    remarks: string;
  }) => {
    try {
      await updateRequest({ id: updateId, is_approved, remarks });
      closeHandler();
    } catch (error) {
      console.error(error);
    }
  };

  const initData = useInitData();

  const onBulkUpate = async () => {
    const idList = selectedRowIds.map((e: any) => e?.original?.exam_request_id);
    try {
      await bulkUpdate({
        id: idList,
        is_approved: "ap",
      });
      closeHandler();
    } catch (error) {
      console.error(error);
    }
  };

  const columns = useMemo(
    () => [
      {
        Header: "S.N.",
        accessor: (_: any, index: number) => `${index + 1}.`,
      },
      {
        Header: "Student Name",
        accessor: "full_name",
      },
      {
        Header: "Phone Number",
        accessor: "phone_number",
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
        Header: "Education Level",
        accessor: "education_level",
      },
      {
        Header: "Symbol Number",
        accessor: "roll_no",
        Cell: ({ row }: CellProps<{ roll_no?: string }>) => {
          return row?.original?.roll_no ?? "N/A";
        },
      },
      {
        Header: "Admit Card",
        accessor: "status",
        Cell: ({ row }: CellProps<{ status: string }>) => {
          const status = getKeyByValue(ExamApproval, row?.original?.status);
          const color =
            status === "APPROVED"
              ? "green"
              : status === "DECLINED"
              ? "red"
              : "orange";
          return (
            <Badge colorScheme={color} px={4} py={1} borderRadius={"7px"}>
              {status}
            </Badge>
          );
        },
      },
      {
        Header: "Remarks",
        accessor: "remarks",
        Cell: ({ row }: CellProps<{ remarks?: string }>) => {
          return (
            <Flex width={36}>
              <Text>{row?.original?.remarks}</Text>
            </Flex>
          );
        },
      },
      {
        Header: "Action",
        Cell: ({
          row,
        }: CellProps<{
          exam_request_id: string;
          service_type: string;
          name: string;
          status: boolean;
        }>) => {
          const onEdit = () => {
            setUpdateId(row?.original?.exam_request_id);
            onModalOpen();
          };

          return (
            <Stack alignItems={"flex-start"}>
              <TableActions
                onEdit={tableActionPermission({
                  ActionFunction: onEdit,
                  permission: "update",
                  data: initData?.data?.permissions["upcoming_exam"],
                })}
              />
            </Stack>
          );
        },
      },
    ],
    []
  );

  const closeHandler = () => {
    onModalClose();
    setUpdateId("");
    onConfirmClose();
  };

  useEffect(() => {
    if (singleDetail) {
      formMethods.reset({
        is_approved: singleDetail.is_approved,
        remarks: singleDetail?.remarks ?? "",
      });
    }
  }, [singleDetail]);

  return (
    <div>
      <BreadCrumb
        title={{
          name: "Upcoming Exam",
          route: `${NAVIGATION_ROUTES.LIVE_EXAM}`,
        }}
        items={[
          {
            name: `Exam Request`,
            route: "",
          },
        ]}
      />
      <ModalForm
        isModalOpen={confirmOpen}
        closeModal={onConfirmClose}
        resetButttonText={"Cancel"}
        submitButtonText={"Confirm"}
        isLoading={bulkUpdateLoading}
        modalSize="xs"
        footerJustify="space-between"
        submitHandler={onBulkUpate}
      >
        <Box
          display={"flex"}
          alignItems={"center"}
          width={"100%"}
          flexDirection={"column"}
        >
          <Text fontSize={"24px"} fontWeight={"bold"}>
            Are you sure want to approve{" "}
            {`${
              selectedRowIds.length &&
              (selectedRowIds.length === examRequest?.exam_requests.length
                ? "all"
                : selectedRowIds.length)
            } students?`}
          </Text>
        </Box>
      </ModalForm>

      <ModalForm
        isModalOpen={isModalOpen}
        closeModal={onModalClose}
        resetButttonText={"Cancel"}
        submitButtonText={"Confirm"}
        isLoading={isLoading}
        modalSize="md"
        footerJustify="space-between"
        submitHandler={formMethods.handleSubmit(onUpdate)}
      >
        <FormControl
          control={"select"}
          options={[
            { value: "de", label: "Decline" },
            { value: "ap", label: "Approved" },
            { value: "pe", label: "Pending" },
          ]}
          size={"md"}
          name={"is_approved"}
          label={"Approve Request"}
          placeholder={"Approve Request"}
          register={formMethods.register}
          selectControl={formMethods.control}
        />
        <FormControl
          control={"input"}
          size={"md"}
          name={"remarks"}
          label={"Remarks"}
          register={formMethods.register}
          selectControl={formMethods.control}
        />
      </ModalForm>
      <Flex
        bgColor={sikaai_colors.white}
        mb={4}
        p={4}
        borderRadius={"7px"}
        justifyContent={"space-around"}
        fontSize={14}
        textAlign="center"
        color={sikaai_colors.gray_text}
      >
        <VStack>
          <Text>Exam Name</Text>
          <Text>{examRequest?.exam_name}</Text>
        </VStack>
        <VStack>
          <Text>Question Set</Text>
          <Text>{examRequest?.question_set}</Text>
        </VStack>
        <VStack>
          <Text>Total Number of Students</Text>
          <Text>{examRequest?.count}</Text>
        </VStack>
        <VStack>
          <Text>Examination Date</Text>
          <Text>{formatDate(examRequest?.exam_date ?? "", false)}</Text>
        </VStack>
        <VStack>
          <Text>Exam Type</Text>
          <Text>
            {ExamType[examRequest?.exam_type as keyof typeof ExamType]}
          </Text>
        </VStack>
      </Flex>

      <Box bgColor={sikaai_colors.white} p={4} borderRadius={"8px"}>
        {isPermissionAvailable({
          permission: "update",
          data: initData?.data?.permissions["upcoming_exam"],
        }) && (
          <Button
            onClick={onConfirmOpen}
            size={"md"}
            disabled={!selectedRowIds.length}
            variant={"solid"}
          >
            Approve Selected{" "}
            {`(${
              selectedRowIds.length &&
              (selectedRowIds.length === examRequest?.exam_requests.length
                ? "All"
                : selectedRowIds.length)
            })`}
          </Button>
        )}
        <DataTable
          data={examRequest?.exam_requests || []}
          loading={examRequestLoading}
          columns={columns}
          onAction={onModalOpen}
          searchText={searchValue}
          setSearchValue={setSearchValue}
          showSelection
          onRowSelected={setSelectedRowIds}
          CSVName={examRequest?.exam_name}
          toCSV
        />
      </Box>
    </div>
  );
};

export default ExamRequestPage;
