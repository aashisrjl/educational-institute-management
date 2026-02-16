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
import FormControl from "@sikaai/components/form/FormControl";
import { NAVIGATION_ROUTES } from "@sikaai/routes/routes.constant";
import { useForm } from "react-hook-form";

import { AddCircleIcon, WarningYellow } from "@sikaai/assets/svgs";
import TableActions from "@sikaai/components/common/table/TableActions";
import {
  useAddRole,
  useDeleteRole,
  useGetRoleDetail,
  useGetRolesList,
  useUpdateRole,
} from "@sikaai/service/service-roles";
import { sikaai_colors } from "@sikaai/theme/color";
import { titleCase } from "@sikaai/utils/string";
import { useEffect, useState } from "react";
import { generatePath, useNavigate } from "react-router-dom";
import { CellProps } from "react-table";
import { ROLES_CODE, ROLESENUM } from "./enum";

const defaultValues = {
  name: "",
  code: "",
  workspace: "",
};

const Roles = () => {
  const {
    isOpen: roleOpen,
    onOpen: onRoleOpen,
    onClose: onRoleClose,
  } = useDisclosure();

  const {
    isOpen: deleteOpen,
    onOpen: onDeleteOpen,
    onClose: onDeleteClose,
  } = useDisclosure();

  const navigate = useNavigate();

  const [isEdit, setEdit] = useState(false);
  const { mutateAsync: addRole, isLoading: addLoading } = useAddRole();
  const { mutateAsync: updateRole, isLoading: updateLoading } = useUpdateRole();
  const { mutateAsync: deleteRole, isLoading: isDeleteLoading } =
    useDeleteRole();

  const { register, handleSubmit, reset, control } = useForm({
    defaultValues,
  });
  const [updateId, setUpdateId] = useState("");

  const { data: rolesList } = useGetRolesList();
  const { data: singleRole } = useGetRoleDetail(updateId);

  const rolesArray = Object.values(ROLESENUM).map(role => ({
    label: titleCase(role),
    value: role,
  }));

  const onAddRole = async (data: typeof defaultValues) => {
    try {
      await addRole(data);
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };

  const onUpdateRole = async (data: typeof defaultValues) => {
    try {
      await updateRole({ id: +updateId, ...data });
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };

  const onDeleteRole = async (id: string) => {
    try {
      await deleteRole(id);
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };

  const roleList = [
    {
      Header: "S.N.",
      accessor: (_: any, index: number) => `${index + 1}.`,
    },
    {
      Header: "Role Name",
      accessor: "name",
    },
    {
      Header: "Code",
      accessor: "code",
    },
    {
      Header: "Workspace",
      accessor: "workspace",
    },

    {
      Header: "Action",
      Cell: ({
        row,
      }: CellProps<{ id: string; code: string; name: string }>) => {
        const onEdit = () => {
          setUpdateId(row.original?.id);
          setEdit(true);
          onRoleOpen();
        };
        const onDelete = () => {
          setUpdateId(row.original?.id);
          onDeleteOpen();
        };
        const onView = () => {
          navigate(
            generatePath(NAVIGATION_ROUTES.MODULES, {
              id: row.original?.code,
            }),
            {
              state: {
                id: row.original?.id,
                name: row.original?.name,
                code: row.original?.code,
              },
            }
          );
        };
        return (
          <Stack alignItems={"flex-start"}>
            <TableActions
              onView={onView}
              onEdit={
                ROLES_CODE.includes(row.original?.code) ? undefined : onEdit
              }
              onDelete={
                ROLES_CODE.includes(row.original?.code) ? undefined : onDelete
              }
            />
          </Stack>
        );
      },
    },
  ];

  useEffect(() => {
    if (singleRole) {
      reset({
        code: singleRole.code,
        name: singleRole.name,
        workspace: singleRole.workspace,
      });
    }
  }, [singleRole, isEdit, updateId]);

  const onCloseHandler = () => {
    reset(defaultValues);
    setUpdateId("");
    setEdit(false);
    onRoleClose();
    onDeleteClose();
  };

  return (
    <>
      <BreadCrumb
        items={[]}
        title={{ name: "Roles", route: `${NAVIGATION_ROUTES.ROLES}` }}
      />

      <ModalForm
        isModalOpen={deleteOpen}
        closeModal={onCloseHandler}
        resetButttonText={"Cancel"}
        submitButtonText={"Confirm"}
        isLoading={isDeleteLoading}
        modalSize="xs"
        footerJustify="space-between"
        submitHandler={() => onDeleteRole(updateId)}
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
        isModalOpen={roleOpen}
        title={isEdit ? "Edit Role" : "Add Role"}
        closeModal={onCloseHandler}
        resetButttonText={"Cancel"}
        submitButtonText={isEdit ? "Update" : "Add"}
        isLoading={addLoading || updateLoading}
        submitHandler={handleSubmit(isEdit ? onUpdateRole : onAddRole)}
      >
        <Flex width={"100%"} gap={3}>
          <FormControl
            control="input"
            size="lg"
            register={register}
            name="name"
            label={"Role Name"}
            placeholder={"Name"}
          />
          <FormControl
            control="input"
            size="lg"
            register={register}
            name="code"
            label={"Code"}
            placeholder={"Code"}
          />
        </Flex>

        <FormControl
          control={"select"}
          options={rolesArray ?? []}
          size={"md"}
          name={"workspace"}
          label={"Workspace"}
          placeholder={"Workspace"}
          register={register}
          selectControl={control}
          isRequired
        />
      </ModalForm>
      <Box bgColor={sikaai_colors.white} p={4} borderRadius={"8px"}>
        <Flex width={"100%"} justifyContent={"end"} pr={5}>
          <Button
            onClick={onRoleOpen}
            leftIcon={<AddCircleIcon />}
            size={"fit"}
          >
            Add Roles
          </Button>
        </Flex>
        <DataTable data={rolesList || []} columns={roleList} />
      </Box>
    </>
  );
};

export default Roles;
