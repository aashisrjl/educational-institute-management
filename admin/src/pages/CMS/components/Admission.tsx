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
  useAddAdmission,
  useDeleteAdmission,
  useGetSchoolListAdmission,
  useGetSingleAdmission,
  useUpdateSingleAdmission,
} from "@sikaai/service/service-admission";
import { useLocation } from "react-router-dom";
import { getTypeId } from "@sikaai/utils/string";
import { useInitData } from "@sikaai/context/index";
import {
  isPermissionAvailable,
  tableActionPermission,
} from "@sikaai/utils/constant";
import { cmsPermissions } from "@sikaai/utils/enum/Subject";

const initialValue = {
  class_name: "",
  GPA: "",
  minimum_subject_grades: "",
};

export const Admission = ({ code }: { code: string }) => {
  const [search, setSearch] = useState("");
  const { register, reset, handleSubmit } = useForm({
    defaultValues: initialValue,
  });

  const [updateId, setUpdateId] = useState("");
  const location = useLocation();
  const { id, type } = getTypeId(location.pathname);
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

  const { data: tableData, isLoading: isDataLoading } =
    useGetSchoolListAdmission(search, id);
  const { data: singleAdmission } = useGetSingleAdmission(updateId);
  const { mutateAsync: updateAdmission, isLoading: updateLoading } =
    useUpdateSingleAdmission();
  const { mutateAsync: deleteAdmission, isLoading: deleteLoading } =
    useDeleteAdmission();
  const { mutateAsync: addAdmission, isLoading: addLoading } =
    useAddAdmission();
  const onUpdateProgram = async (data: typeof initialValue) => {
    try {
      await updateAdmission({
        id: updateId,
        data: { ...data, school: id },
      });
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };

  const onAddProgram = async (data: typeof initialValue) => {
    try {
      await addAdmission({ ...data, school: id });
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };

  const onDeleteProgram = async (id: string) => {
    try {
      await deleteAdmission(id);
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
        Header: "Class",
        accessor: "class_name",
      },
      { Header: "Grade Point Average (GPA)", accessor: "GPA" },
      {
        Header: "Minimun Grade Subject",
        accessor: "minimum_subject_grades",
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
    if (singleAdmission) {
      reset({
        class_name: singleAdmission.class_name,
        GPA: singleAdmission.GPA,
        minimum_subject_grades: singleAdmission.minimum_subject_grades,
      });
    }
  }, [singleAdmission]);
  return (
    <div>
      <ModalForm
        isModalOpen={isModalOpen}
        title={updateId ? "Edit Admission" : "Add Admission"}
        closeModal={onCloseHandler}
        resetButttonText={"Cancel"}
        submitButtonText={updateId ? "Edit" : "Add"}
        isLoading={updateLoading || addLoading}
        submitHandler={handleSubmit(updateId ? onUpdateProgram : onAddProgram)}
      >
        <FormControl
          control={"input"}
          size="md"
          register={register}
          name={"class_name"}
          placeholder={"Enter Class Range"}
          label={"Class Range"}
          isRequired
          borderRadius="6px"
        />
        <FormControl
          control={"input"}
          size="md"
          register={register}
          name={"GPA"}
          placeholder={"Enter Grade Point Average (GPA)"}
          label={"Grade Point Average (GPA)"}
          isRequired
          borderRadius="6px"
          type="number"
          step="0.10"
          max="4"
        />
        <FormControl
          control={"input"}
          size="md"
          register={register}
          name={"minimum_subject_grades"}
          placeholder={"Enter Minimum Subject Grade"}
          label={"Minimum Subject Grade"}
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

      <TitleComponent code={code} id={id} type={type} heading="Admission" />

      <Box mt={10}>
        <Text
          color={sikaai_colors.primary_500}
          fontSize={"lg"}
          fontWeight={"bold"}
        >
          Admission list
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
              Add Admission Criteria
            </Button>
          </Flex>
        )}
      </Box>
      <DataTable
        data={tableData || []}
        loading={isDataLoading}
        columns={columns}
        onAction={onModalOpen}
        searchText={search}
        setSearchValue={setSearch}
        isSearch
      />
    </div>
  );
};
