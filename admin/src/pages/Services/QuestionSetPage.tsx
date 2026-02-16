import {
  Box,
  Button,
  Flex,
  Stack,
  Text,
  useDisclosure,
} from "@chakra-ui/react";
import { BreadCrumb } from "@sikaai/components/common/breadCrumb";
import ModalForm from "@sikaai/components/common/Modal/Modal";
import DataTable from "@sikaai/components/common/table";
import TableActions from "@sikaai/components/common/table/TableActions";
import FormControl from "@sikaai/components/form/FormControl";
import { NAVIGATION_ROUTES } from "@sikaai/routes/routes.constant";

import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { CellProps } from "react-table";
import { sikaai_colors } from "@sikaai/theme/color";
import { PlusIcon, WarningYellow } from "@sikaai/assets/svgs";
import {
  useDeleteQuestionSet,
  useEditQuestionSet,
  useGetQuestionSet,
  useGetSetDetail,
  usePostQuestionSet,
} from "@sikaai/service/sikaai-modelSet";
import { useInitData } from "@sikaai/context/index";
import {
  isPermissionAvailable,
  tableActionPermission,
} from "@sikaai/utils/constant";

const initialValue = {
  name: "",
  code: "",
};

interface LocationState {
  university: {
    id: string;
    name: string;
  };
  testName: string;
}

const QuestionSetPage = () => {
  const navigate = useNavigate();
  const [searchValue, setSearchValue] = useState("");
  const { testId = "" } = useParams();
  const { university, testName } = useLocation().state as LocationState;
  const { name, id: uniId } = university; //
  const { reset, handleSubmit, register } = useForm({
    defaultValues: initialValue,
  });

  const initData = useInitData();

  const [isEdit, setEdit] = useState(false);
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

  const columns = useMemo(
    () => [
      {
        Header: "S.N.",
        accessor: (_: any, index: number) => `${index + 1}.`,
      },
      {
        Header: "Set Name",
        accessor: "name",
      },
      {
        Header: "Set Code",
        accessor: "code",
      },

      {
        Header: "Action",
        Cell: ({
          row,
        }: CellProps<{ id: string; service_type: string; name: string }>) => {
          const onEdit = () => {
            setUpdateId(row.original?.id);
            setEdit(true);
            onModalOpen();
          };
          const onDelete = () => {
            setUpdateId(row.original?.id);
            onDeleteOpen();
          };

          const onQuestionSetDetail = () =>
            navigate(
              `${NAVIGATION_ROUTES.ADMISSION_TEST}/${row.original.id}/setdetail/${testId}`,

              {
                state: {
                  university: {
                    id: uniId,
                    name,
                  },
                  testName,
                  setdetails: {
                    name: row.original.name,
                    id: row.original.id,
                  },
                },
              }
            );

          return (
            <Stack alignItems={"flex-start"}>
              <TableActions
                onEdit={tableActionPermission({
                  permission: "update",
                  ActionFunction: onEdit,
                  data: initData?.data?.permissions["admission_test"],
                })}
                onDelete={tableActionPermission({
                  permission: "update",
                  ActionFunction: onDelete,
                  data: initData?.data?.permissions["admission_test"],
                })}
                onQuestionSet={onQuestionSetDetail}
              />
            </Stack>
          );
        },
      },
    ],
    []
  );

  // React queries
  const { data: questionSetList, isLoading: questionSetLoading } =
    useGetQuestionSet(testId);
  const addQuestionSet = usePostQuestionSet();
  const { mutateAsync: deleteQuestionSet, isLoading: deleteLoading } =
    useDeleteQuestionSet();
  const { data: singleQuestionSet } = useGetSetDetail(updateId);
  const { mutateAsync: updateQuestionSet, isLoading: updateLoading } =
    useEditQuestionSet();

  // React queries end
  const onAddQuestionSet = async (data: typeof initialValue) => {
    try {
      await addQuestionSet.mutateAsync({
        ...data,
        admission_test: testId,
      });
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };

  const onUpdateQuestionset = async (data: typeof initialValue) => {
    try {
      await updateQuestionSet({
        id: updateId,
        data: {
          ...data,
          admission_test: testId,
        },
      });
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };

  const onDeleteAdmission = async (id: string) => {
    try {
      await deleteQuestionSet(id);
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (singleQuestionSet) {
      reset({
        code: singleQuestionSet.code,
        name: singleQuestionSet.name,
      });
    }
  }, [updateId, isEdit, singleQuestionSet]);

  const onCloseHandler = () => {
    reset(initialValue);
    setUpdateId("");
    setEdit(false);
    onModalClose();
    onDeleteClose();
  };

  return (
    <>
      <ModalForm
        isModalOpen={deleteOpen}
        closeModal={onDeleteClose}
        resetButttonText={"Cancel"}
        submitButtonText={"Confirm"}
        isLoading={deleteLoading}
        modalSize="xs"
        footerJustify="space-between"
        submitHandler={() => onDeleteAdmission(updateId)}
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
      <ModalForm
        isModalOpen={isModalOpen}
        title={isEdit ? "Edit Question Set" : "Add Question Set"}
        closeModal={onCloseHandler}
        resetButttonText={"Cancel"}
        submitButtonText={isEdit ? "Update" : "Add"}
        isLoading={updateLoading || addQuestionSet.isLoading}
        submitHandler={handleSubmit(
          isEdit ? onUpdateQuestionset : onAddQuestionSet
        )}
      >
        <Flex gap={3}>
          <FormControl
            control={"input"}
            size="md"
            register={register}
            name={"name"}
            placeholder={"Enter Set Name"}
            label={"Set Name"}
            isRequired
            borderRadius="6px"
          />
          <FormControl
            control={"input"}
            size="md"
            register={register}
            name={"code"}
            placeholder={"Enter Code"}
            label={"Set Code"}
            isRequired
            borderRadius="6px"
          />
        </Flex>
      </ModalForm>
      <BreadCrumb
        title={{
          name: "Admission Test",
          route: `${NAVIGATION_ROUTES.ADMISSION_TEST}`,
        }}
        items={[
          {
            name: name,
            route: "/tests",
          },
          {
            name: testName,
            route: "/tests",
          },
          {
            name: "Set setup",
            route: "",
            notClickable: true,
          },
        ]}
      />
      <Box bgColor={sikaai_colors.white} p={4} borderRadius={"8px"}>
        {isPermissionAvailable({
          permission: "update",
          data: initData?.data?.permissions["admission_test"],
        }) && (
          <Flex mt={5}>
            <Button
              width={"auto"}
              leftIcon={<PlusIcon />}
              onClick={onModalOpen}
            >
              Add Question Set
            </Button>
          </Flex>
        )}
        <DataTable
          data={questionSetList || []}
          loading={questionSetLoading}
          columns={columns}
          onAction={onModalOpen}
          searchText={searchValue}
          setSearchValue={setSearchValue}
        />
      </Box>
    </>
  );
};

export default QuestionSetPage;
