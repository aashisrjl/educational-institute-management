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
import { useDeleteMock, useGetMockExam } from "@sikaai/service/service-exam";
import { sikaai_colors } from "@sikaai/theme/color";
import { useMemo, useState } from "react";
import { CellProps } from "react-table";
import ModalForm from "@sikaai/components/common/Modal/Modal";
import MockInfoModal from "./MockInfoModal";
import {
  isPermissionAvailable,
  tableActionPermission,
} from "@sikaai/utils/constant";
import { useInitData } from "@sikaai/context/index";

const MockExamSetup = () => {
  const [searchValue, setSearchValue] = useState("");
  const [updateId, setUpdateId] = useState("");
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

  const { data: mockList, isLoading: mockLoading } =
    useGetMockExam(searchValue);
  const { mutateAsync: deleteMock, isLoading: deleteLoading } = useDeleteMock();

  const initData = useInitData();
  const onDeleteMock = async (id: string) => {
    try {
      await deleteMock(id);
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
        Header: "Admission Test Name",
        accessor: "admission_test_details.name",
      },
      {
        Header: "Admission Test ID",
        accessor: "admission_test_details.code",
      },
      {
        Header: "Full Marks",
        accessor: "admission_test_details.full_marks",
      },
      {
        Header: "Pass Marks",
        accessor: "admission_test_details.pass_marks",
      },

      {
        Header: "Action",
        Cell: ({
          row,
        }: CellProps<{ id: string; service_type: string; name: string }>) => {
          const onEdit = () => {
            setUpdateId(row.original?.id);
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
                  data: initData?.data?.permissions["mock_exam"],
                })}
                onDelete={tableActionPermission({
                  ActionFunction: onDelete,
                  permission: "delete",
                  data: initData?.data?.permissions["mock_exam"],
                })}
                // onRequestView={() => {
                //   navigate(
                //     generatePath(NAVIGATION_ROUTES.EXAM_REQUEST_PAGE, {
                //       exam_id: row?.original?.id,
                //     })
                //   );
                // }}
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
        submitHandler={() => onDeleteMock(updateId)}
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
          name: "Mock Exam Setup",
          route: `${NAVIGATION_ROUTES.MOCK_EXAM}`,
        }}
        items={[]}
      />
      <MockInfoModal
        updateId={updateId}
        setUpdateId={setUpdateId}
        isModalOpen={isModalOpen}
        onModalClose={onModalClose}
      />
      <Box bgColor={sikaai_colors.white} p={4} borderRadius={"8px"}>
        {isPermissionAvailable({
          permission: "write",
          data: initData?.data?.permissions["mock_exam"],
        }) && (
          <Flex mt={5} justifyContent={"end"}>
            <Button
              width={"auto"}
              leftIcon={<PlusIcon />}
              onClick={onModalOpen}
            >
              Add Mock Exam
            </Button>
          </Flex>
        )}

        <DataTable
          data={mockList || []}
          loading={mockLoading}
          columns={columns}
          isSearch
          onAction={onModalOpen}
          searchText={searchValue}
          setSearchValue={setSearchValue}
        />
      </Box>
    </div>
  );
};

export default MockExamSetup;
