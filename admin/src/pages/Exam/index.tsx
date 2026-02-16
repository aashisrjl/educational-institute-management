import {
  Flex,
  Button,
  Stack,
  useDisclosure,
  Box,
  Text,
} from "@chakra-ui/react";
import { PlusIcon, WarningYellow } from "@sikaai/assets/svgs";
import { BreadCrumb } from "@sikaai/components/common/breadCrumb";
import DataTable from "@sikaai/components/common/table";
import TableActions from "@sikaai/components/common/table/TableActions";
import { NAVIGATION_ROUTES } from "@sikaai/routes/routes.constant";
import { useDeleteExam, useGetExams } from "@sikaai/service/service-exam";
import { sikaai_colors } from "@sikaai/theme/color";
import { useMemo, useState } from "react";
import { CellProps } from "react-table";
import ExamInfoModal from "./ExamInfoModal";
import { convertToAmPm, formatDate } from "@sikaai/utils/date";
import ModalForm from "@sikaai/components/common/Modal/Modal";
import {
  isPermissionAvailable,
  tableActionPermission,
} from "@sikaai/utils/constant";
import { useInitData } from "@sikaai/context/index";

const LiveExamSetup = () => {
  const [searchValue, setSearchValue] = useState("");
  const [updateId, setUpdateId] = useState("");
  const {
    isOpen: isModalOpen,
    onOpen: onModalOpen,
    onClose: onModalClose,
  } = useDisclosure();

  const initData = useInitData();

  const {
    isOpen: deleteOpen,
    onOpen: onDeleteOpen,
    onClose: onDeleteClose,
  } = useDisclosure();

  const { data: examList, isLoading: examLoading } = useGetExams(searchValue);
  const { mutateAsync: deleteExam, isLoading: deleteLoading } = useDeleteExam();

  const onDeleteExam = async (id: string) => {
    try {
      await deleteExam(id);
      onCloseHandler();
    } catch (error) {
      console.log(error);
    }
  };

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
        Header: "Admission Test ID",
        accessor: "admission_test_details.code",
      },
      {
        Header: "Exam Start Date",
        accessor: "date",
      },
      {
        Header: "Start Time",
        accessor: "start_time",

        Cell: ({ row }: CellProps<{ start_time: string }>) => {
          return convertToAmPm(row?.original?.start_time ?? "");
        },
      },

      {
        Header: "End Time",
        accessor: "end_time",

        Cell: ({ row }: CellProps<{ end_time: string }>) => {
          return convertToAmPm(row?.original?.end_time ?? "");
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
        Header: "Scheduled Result Time",
        accessor: "scheduled_result_time",
        Cell: ({ row }: CellProps<{ scheduled_result_time: string }>) => {
          return formatDate(row?.original?.scheduled_result_time);
        },
      },

      {
        Header: "Action",
        Cell: ({
          row,
        }: CellProps<{ id: string; service_type: string; name: string }>) => {
          const onEdit = () => {
            setUpdateId(row.original?.id);
            // setEdit(true);
            onModalOpen();
          };
          const onDelete = () => {
            setUpdateId(row?.original?.id);
            onDeleteOpen();
          };

          return (
            <Stack alignItems={"flex-start"}>
              <TableActions
                onEdit={tableActionPermission({
                  ActionFunction: onEdit,
                  permission: "update",
                  data: initData?.data?.permissions["live_exam"],
                })}
                onDelete={tableActionPermission({
                  ActionFunction: onDelete,
                  permission: "delete",
                  data: initData?.data?.permissions["live_exam"],
                })}
              />
            </Stack>
          );
        },
      },
    ],
    []
  );

  const onCloseHandler = () => {
    setUpdateId("");
    onDeleteClose();
    onModalClose();
  };

  return (
    <div>
      <ModalForm
        isModalOpen={deleteOpen}
        closeModal={onDeleteClose}
        resetButttonText={"Cancel"}
        submitButtonText={"Confirm"}
        isLoading={deleteLoading}
        modalSize="xs"
        footerJustify="space-between"
        submitHandler={() => onDeleteExam(updateId)}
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
          name: "Live Exam Setup",
          route: `${NAVIGATION_ROUTES.LIVE_EXAM}`,
        }}
        items={[]}
      />
      <ExamInfoModal
        updateId={updateId}
        setUpdateId={setUpdateId}
        isModalOpen={isModalOpen}
        onModalClose={onModalClose}
      />
      <Box bgColor={sikaai_colors.white} p={4} borderRadius={"8px"}>
        {isPermissionAvailable({
          permission: "write",
          data: initData?.data?.permissions["live_exam"],
        }) && (
          <Flex mt={5} justifyContent={"end"}>
            <Button
              width={"auto"}
              leftIcon={<PlusIcon />}
              onClick={onModalOpen}
            >
              Add Live Exam
            </Button>
          </Flex>
        )}

        <DataTable
          data={examList || []}
          loading={examLoading}
          columns={columns}
          onAction={onModalOpen}
          isSearch
          searchText={searchValue}
          setSearchValue={setSearchValue}
        />
      </Box>
    </div>
  );
};

export default LiveExamSetup;
