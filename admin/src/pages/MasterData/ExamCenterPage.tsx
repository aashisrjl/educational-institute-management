import {
  Box,
  Button,
  Flex,
  Spinner,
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
import { CellProps } from "react-table";
import { sikaai_colors } from "@sikaai/theme/color";
import { PlusIcon, WarningYellow } from "@sikaai/assets/svgs";
import {
  useAddExamCenter,
  useDeleteExamCenter,
  useGetAllExamCenter,
  useGetSingleExamCenter,
  useUpdateSingleExamCenter,
} from "@sikaai/service/service-exam";
import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  isPermissionAvailable,
  tableActionPermission,
} from "@sikaai/utils/constant";
import { useInitData } from "@sikaai/context/index";

const initialValue = {
  name: "",
  code: "",
  address: "",
};

const validationSchema = Yup.object({
  name: Yup.string()
    .required("Exam center name is required.")
    .max(100, "Name cannot exceed 100 characters"),
  code: Yup.string()
    .required("Exam Center code is required.")
    .max(50, "Code cannot exceed 50 characters."),
  address: Yup.string()
    .required("Address is required")
    .max(100, "Address cannot exceed 100 characters"),
});
const ExamCenterPage = () => {
  const [searchValue, setSearchValue] = useState("");

  const {
    reset,
    handleSubmit,
    register,
    formState: { errors },
  } = useForm({
    defaultValues: initialValue,
    resolver: yupResolver(validationSchema),
  });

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

  // React queries
  const { data: tableData, isFetching: tableDataFetching } =
    useGetAllExamCenter({
      enabled: true,
      search: searchValue,
    });
  const addExamCenter = useAddExamCenter();
  const initData = useInitData();

  const { mutateAsync: deleteExamCenter, isLoading: isDeleteLoading } =
    useDeleteExamCenter();
  const { data: singleExamCenter } = useGetSingleExamCenter(updateId);
  const { mutateAsync: updateExamCenter, isLoading: updateLoading } =
    useUpdateSingleExamCenter();

  // React queries end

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
        Header: "Address",
        Cell: ({ row }: CellProps<{ address: string }>) => {
          return <Text noOfLines={2}>{row?.original?.address}</Text>;
        },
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

          return (
            <Stack alignItems={"flex-start"}>
              <TableActions
                onEdit={tableActionPermission({
                  ActionFunction: onEdit,
                  permission: "update",
                  data: initData?.data?.permissions["examCenter"],
                })}
                onDelete={tableActionPermission({
                  ActionFunction: onDelete,
                  permission: "delete",
                  data: initData?.data?.permissions["examCenter"],
                })}
              />
            </Stack>
          );
        },
      },
    ],
    [tableDataFetching]
  );

  const onAddExamCenter = async (data: typeof initialValue) => {
    try {
      await addExamCenter.mutateAsync(data);
      onCloseHandler();
    } catch (error) {
      console.log(error);
    }
  };

  const onUpdateExamCenter = async (data: typeof initialValue) => {
    try {
      await updateExamCenter({
        id: updateId,
        data: {
          ...data,
        },
      });
      onCloseHandler();
    } catch (error) {
      console.log(error);
    }
  };

  const onDeleteExamCenter = async (id: string) => {
    try {
      await deleteExamCenter(id);
      onCloseHandler();
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (singleExamCenter) {
      reset({
        code: singleExamCenter.code,
        name: singleExamCenter.name,
        address: singleExamCenter.address,
      });
    }
  }, [updateId, isEdit, singleExamCenter]);

  const onCloseHandler = () => {
    reset(initialValue);
    setUpdateId("");
    setEdit(false);
    onModalClose();
    onDeleteClose();
  };

  tableDataFetching && <Spinner />;

  return (
    <>
      <ModalForm
        isModalOpen={isModalOpen}
        title={isEdit ? "Edit Exam Center" : "Add Exam Center"}
        closeModal={onCloseHandler}
        resetButttonText={"Cancel"}
        submitButtonText={isEdit ? "Update" : "Add"}
        isLoading={updateLoading || addExamCenter.isLoading}
        submitHandler={handleSubmit(
          isEdit ? onUpdateExamCenter : onAddExamCenter
        )}
      >
        <Flex gap={3}>
          <FormControl
            control={"input"}
            size="md"
            register={register}
            name={"name"}
            placeholder={"Enter Center Name"}
            label={"Exam Center Name"}
            isRequired
            borderRadius="6px"
            error={errors?.name?.message || ""}
          />
          <FormControl
            control={"input"}
            size="md"
            register={register}
            name={"code"}
            placeholder={"Enter Exam Center Code"}
            label={"Exam Center Code"}
            isRequired
            borderRadius="6px"
            error={errors?.code?.message || ""}
          />
        </Flex>
        <FormControl
          control={"input"}
          size="md"
          register={register}
          name={"address"}
          placeholder={"Enter Exam Center Address"}
          label={"Exam Center Address"}
          isRequired
          borderRadius="6px"
          error={errors?.address?.message || ""}
        />
      </ModalForm>

      <ModalForm
        isModalOpen={deleteOpen}
        closeModal={onCloseHandler}
        resetButttonText={"Cancel"}
        submitButtonText={"Confirm"}
        isLoading={isDeleteLoading}
        modalSize="xs"
        footerJustify="space-between"
        submitHandler={() => onDeleteExamCenter(updateId)}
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
          name: "Master Data",
          route: "",
        }}
        items={[
          {
            name: "Exam Center Data",
            route: `${NAVIGATION_ROUTES.EXAM_CENTER}`,
          },
        ]}
      />
      <Box bgColor={sikaai_colors.white} p={4} borderRadius={"8px"}>
        {isPermissionAvailable({
          permission: "write",
          data: initData?.data?.permissions["examCenter"],
        }) && (
          <Flex mt={5} justifyContent={"end"}>
            <Button
              width={"auto"}
              leftIcon={<PlusIcon />}
              onClick={onModalOpen}
            >
              Add Exam Center
            </Button>
          </Flex>
        )}

        <DataTable
          data={tableData || []}
          loading={tableDataFetching}
          columns={columns}
          onAction={onModalOpen}
          isSearch
          searchText={searchValue}
          setSearchValue={setSearchValue}
        />
      </Box>
    </>
  );
};

export default ExamCenterPage;
