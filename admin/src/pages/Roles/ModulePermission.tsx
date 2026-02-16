import {
  Box,
  HStack,
  SimpleGrid,
  Stack,
  Text,
  useDisclosure,
} from "@chakra-ui/react";
import { yupResolver } from "@hookform/resolvers/yup";
import { WarningYellow } from "@sikaai/assets/svgs";
import ModalForm from "@sikaai/components/common/Modal/Modal";
import DataTable from "@sikaai/components/common/table";
import TableActions from "@sikaai/components/common/table/TableActions";
import FormControl from "@sikaai/components/form/FormControl";
import {
  IAvailablePermission,
  useDeleteModulePermission,
  useGetModuleDetail,
  useGetPermissionModule,
  useUpdateModulePermission,
} from "@sikaai/service/service-roles";
import { sikaai_colors } from "@sikaai/theme/color";
import { titleCaseUnderscore } from "@sikaai/utils/string";
import { Fragment, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Cell } from "react-table";
import * as Yup from "yup";

const validationSchema = Yup.object().shape({
  permission: Yup.array().of(
    Yup.object().shape({
      value: Yup.string().required(),
      label: Yup.string().required(),
    })
  ),
});

const initialValue = {
  permission: [],
};

export const ModulePermission = ({
  permissionList,
  id,
}: {
  permissionList?: IAvailablePermission[];
  id: string;
}) => {
  const [searchValue, setSearchValue] = useState("");
  const [moduleId, setModuleId] = useState("");

  const { reset, handleSubmit, register, control } = useForm({
    defaultValues: initialValue,
    resolver: yupResolver(validationSchema),
  });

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

  const { data: moduleDetail, isLoading: moduleLoading } =
    useGetModuleDetail(moduleId);
  const { data: permissionDetail } = useGetPermissionModule({
    module_id: moduleId,
    role_id: id,
  });
  const { mutateAsync: updateModule, isLoading: updateLoading } =
    useUpdateModulePermission();

  const { mutateAsync: deleteModule, isLoading: deleteLoading } =
    useDeleteModulePermission();

  const moduleList = [
    {
      Header: "S.N.",
      accessor: (_: any, index: number) => `${index + 1}.`,
    },
    {
      Header: "Module Name",
      accessor: "module_name",
    },
    {
      Header: "Available Permissions",
      accessor: "permission",
      Cell: ({ row }: Cell<{ permissions: string[] }>) => {
        return (
          <HStack>
            {row?.original?.permissions.map(e => (
              <Text key={e}>{titleCaseUnderscore(e)}</Text>
            ))}
          </HStack>
        );
      },
    },

    {
      Header: "Action",
      Cell: ({
        row,
      }: Cell<{
        id: string;
        available_permissions: string[];
        name: string;
        code: string;
        module: string;
      }>) => {
        const onView = () => {
          setModuleId(row.original?.module);
          onModalOpen();
        };

        const onDelete = () => {
          setModuleId(row.original?.module);
          onDeleteOpen();
        };

        return (
          <Stack alignItems={"flex-start"}>
            <TableActions onView={onView} onDelete={onDelete} />
          </Stack>
        );
      },
    },
  ];

  const handleFormSubmit = async (data: any) => {
    try {
      const processedData = Object.keys(data).filter(key => data[key] === true);
      const apiData = {
        role: id,
        module: moduleId,
        permissions: processedData,
      };

      await updateModule(apiData);
      onModalClose();
    } catch (error) {
      console.error(error);
    }
  };

  const onRemovePermissions = async (data: {
    module: string;
    role: string;
  }) => {
    try {
      const apiData = {
        role: data?.role,
        module: data?.module,
      };

      await deleteModule(apiData);
      onDeleteClose();
    } catch (error) {
      console.error(error);
    }
  };

  const onCloseHandler = () => {
    reset({});
    setModuleId("");
    onModalClose();
    onDeleteClose();
  };

  useEffect(() => {
    const formData: Record<string, boolean> = {};
    if (permissionDetail) {
      permissionDetail.permissions?.forEach(e => {
        formData[e as keyof typeof formData] =
          permissionDetail?.permissions.includes(e);
      });
      reset({ ...formData });
    }
    if (!permissionDetail?.permissions?.length) {
      reset({ ...formData });
    }
  }, [permissionDetail]);

  return (
    <>
      <ModalForm
        isModalOpen={isModalOpen}
        title={"Edit Module Permission"}
        closeModal={onCloseHandler}
        resetButttonText={"Cancel"}
        submitButtonText={"Submit"}
        isLoading={updateLoading}
        submitHandler={handleSubmit(handleFormSubmit)}
      >
        <Text mt={5} fontWeight={"semibold"} fontSize={"lg"}>
          Permissions
        </Text>
        <SimpleGrid
          columns={4}
          mt={3}
          p={5}
          justifyContent={"center"}
          bg={sikaai_colors.gray_50}
        >
          {!moduleLoading &&
            moduleDetail?.available_permissions?.map(e => (
              <Fragment key={e}>
                <FormControl
                  control={"checkbox"}
                  size="md"
                  alignItems="center"
                  register={register("permission")}
                  selectControl={control}
                  name={e}
                  label={`${titleCaseUnderscore(e)}`}
                  borderRadius="6px"
                  borderColor="gray"
                />
              </Fragment>
            ))}
        </SimpleGrid>
      </ModalForm>
      <ModalForm
        isModalOpen={deleteOpen}
        closeModal={onCloseHandler}
        resetButttonText={"Cancel"}
        submitButtonText={"Confirm"}
        isLoading={deleteLoading}
        modalSize="xs"
        footerJustify="space-between"
        submitHandler={() =>
          onRemovePermissions({ role: id, module: moduleId })
        }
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

      <Box>
        <DataTable
          data={permissionList ?? []}
          columns={moduleList}
          isSearch
          searchText={searchValue}
          setSearchValue={setSearchValue}
        />
      </Box>
    </>
  );
};
