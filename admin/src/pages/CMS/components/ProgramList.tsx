import { useForm } from "react-hook-form";
import { TitleComponent } from "./TitleComponent";
import {
  Box,
  Button,
  Flex,
  Stack,
  Text,
  useDisclosure,
} from "@chakra-ui/react";
import { sikaai_colors } from "@sikaai/theme/color";
import { PlusIcon, WarningYellow } from "@sikaai/assets/svgs";
import ModalForm from "@sikaai/components/common/Modal/Modal";
import FormControl from "@sikaai/components/form/FormControl";
import { useEffect, useMemo, useState } from "react";
import { CellProps } from "react-table";
import TableActions from "@sikaai/components/common/table/TableActions";
import DataTable from "@sikaai/components/common/table";
import {
  useAddProgram,
  useDeleteProgram,
  useGetSchoolListProgram,
  useGetSingleProgram,
  useUpdateSingleProgram,
} from "@sikaai/service/service-programs";
import { useLocation } from "react-router-dom";
import { getTypeId } from "@sikaai/utils/string";
import { useInitData } from "@sikaai/context/index";
import {
  isPermissionAvailable,
  tableActionPermission,
} from "@sikaai/utils/constant";
import { cmsPermissions } from "@sikaai/utils/enum/Subject";

const initialValue = {
  name: "",
  description: "",
};

export const ProgramList = ({ code }: { code: string }) => {
  const [searchValue, setSearchValue] = useState("");
  const { register, reset, handleSubmit } = useForm({
    defaultValues: initialValue,
  });
  const [updateId, setUpdateId] = useState("");
  const location = useLocation();
  const { id, type } = getTypeId(location.pathname);

  const initData = useInitData();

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

  const { data: tableData, isLoading: isDataLoading } = useGetSchoolListProgram(
    searchValue,
    id
  );
  const { data: singleProgram } = useGetSingleProgram(updateId);
  const { mutateAsync: updateProgram, isLoading: updateLoading } =
    useUpdateSingleProgram();
  const { mutateAsync: deleteProgram, isLoading: deleteLoading } =
    useDeleteProgram();
  const { mutateAsync: addProgram, isLoading: addLoading } = useAddProgram();
  const onUpdateProgram = async (data: typeof initialValue) => {
    try {
      await updateProgram({
        id: updateId,
        data: {
          ...data,
          school: id,
        },
      });
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };

  const onAddProgram = async (data: typeof initialValue) => {
    try {
      await addProgram({ ...data, school: id });
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };

  const onDeleteProgram = async (id: string) => {
    try {
      await deleteProgram(id);
      onCloseHandler();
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
        Header: "Program Name",
        accessor: "name",
      },
      {
        Header: "Description",
        Cell: ({ row }: CellProps<{ description?: string }>) => {
          return <Text noOfLines={2}>{row?.original?.description}</Text>;
        },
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
            setUpdateId(row.original?.id);
            onDeleteOpen();
          };

          return (
            <Stack alignItems={"flex-start"}>
              <TableActions
                onEdit={tableActionPermission({
                  data: initData?.data?.permissions[cmsPermissions[type]],
                  permission: "update",
                  ActionFunction: onEdit,
                })}
                onDelete={tableActionPermission({
                  data: initData?.data?.permissions[cmsPermissions[type]],
                  permission: "update",
                  ActionFunction: onDelete,
                })}
              />
            </Stack>
          );
        },
      },
    ],
    [isDataLoading, initData]
  );

  const onCloseHandler = () => {
    reset({});
    setUpdateId("");
    onModalClose();
    onDeleteClose();
  };

  useEffect(() => {
    if (singleProgram) {
      reset({
        description: singleProgram.description,
        name: singleProgram.name,
      });
    }
  }, [singleProgram]);
  return (
    <div>
      <ModalForm
        isModalOpen={isModalOpen}
        title={updateId ? "Edit Program" : "Add Program"}
        closeModal={onCloseHandler}
        resetButttonText={"Cancel"}
        submitButtonText={updateId ? "Edit" : "Add"}
        isLoading={updateLoading || addLoading}
        submitHandler={handleSubmit(updateId ? onUpdateProgram : onAddProgram)}
      >
        {/* <Flex gap={3}>
          <FormControl
            control={"input"}
            size="md"
            register={register}
            name={"question_text"}
            placeholder={"Enter Question"}
            label={"Question"}
            isRequired
            borderRadius="6px"
          />
        </Flex> */}

        <FormControl
          control={"input"}
          size="md"
          register={register}
          name={"name"}
          placeholder={"Enter Program Name"}
          label={"Program Name"}
          isRequired
          borderRadius="6px"
        />
        <FormControl
          control={"textArea"}
          size="md"
          register={register}
          name={"description"}
          placeholder={"Enter Program Description"}
          label={"Program Description"}
          isRequired
          borderRadius="6px"
        />
      </ModalForm>
      <ModalForm
        isModalOpen={deleteOpen}
        closeModal={onCloseHandler}
        resetButttonText={"Cancel"}
        submitButtonText={"Confirm"}
        isLoading={deleteLoading}
        modalSize="xs"
        footerJustify="space-between"
        submitHandler={() => onDeleteProgram(updateId)}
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

      <TitleComponent code={code} id={id} type={type} heading="Program" />

      <Box mt={10}>
        <Text
          color={sikaai_colors.primary_500}
          fontSize={"lg"}
          fontWeight={"bold"}
        >
          Programs list
        </Text>
        {isPermissionAvailable({
          data: initData?.data?.permissions[cmsPermissions[type]],
          permission: "update",
        }) && (
          <Flex justifyContent={"end"}>
            <Button
              leftIcon={<PlusIcon />}
              width={"auto"}
              onClick={onModalOpen}
            >
              Add Program
            </Button>
          </Flex>
        )}
      </Box>
      <DataTable
        data={tableData || []}
        loading={isDataLoading}
        columns={columns}
        onAction={onModalOpen}
        searchText={searchValue}
        setSearchValue={setSearchValue}
        isSearch
      />
    </div>
  );
};
