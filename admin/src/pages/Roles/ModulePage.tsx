import { Box, Button, HStack, useDisclosure } from "@chakra-ui/react";
import { BreadCrumb } from "@sikaai/components/common/breadCrumb";
import FormControl from "@sikaai/components/form/FormControl";
import { NAVIGATION_ROUTES } from "@sikaai/routes/routes.constant";

import { PlusIcon } from "@sikaai/assets/svgs";
import ModalForm from "@sikaai/components/common/Modal/Modal";
import {
  useAddModulePermission,
  useGetRoleBasedPermissionModule,
  useGetUnassignedRole,
} from "@sikaai/service/service-roles";
import { formatSelectOptions } from "@sikaai/utils/FormatOptions";
import { useForm } from "react-hook-form";
import { useLocation } from "react-router-dom";
import { ModulePermission } from "./ModulePermission";

type LocationState = {
  id: string;
  name: string;
  code?: string;
};

const initialValue = {
  module: "",
};

const ModulePage = () => {
  const { id, name, code } = useLocation().state as LocationState;
  const {
    isOpen: isModalOpen,
    onOpen: onModalOpen,
    onClose: onModalClose,
  } = useDisclosure();

  const { data: unassignedModule } = useGetUnassignedRole({
    role: code ?? "",
  });
  const { mutateAsync: addModule, isLoading: addLoading } =
    useAddModulePermission();

  const { reset, handleSubmit, register, control } = useForm({
    defaultValues: initialValue,
  });

  const { data: permissionList } = useGetRoleBasedPermissionModule({
    role: code ?? "",
  });

  const handleFormSubmit = async (data: any) => {
    try {
      const apiData = {
        role: id,
        module: data.module,
      };

      await addModule(apiData);
      reset({});
      onModalClose();
    } catch (error) {
      console.error(error);
    }
  };

  const onCloseHandler = () => {
    reset({});
    onModalClose();
  };

  const modulePermissions = formatSelectOptions({
    data: unassignedModule,
    labelKeys: ["name"],
    valueKey: "id",
  });

  return (
    <>
      <ModalForm
        isModalOpen={isModalOpen}
        title={"Add Module Permission"}
        closeModal={onCloseHandler}
        resetButttonText={"Cancel"}
        submitButtonText={"Submit"}
        isLoading={addLoading}
        submitHandler={handleSubmit(handleFormSubmit)}
      >
        <FormControl
          control={"select"}
          size="md"
          placeholder="Permissions"
          register={register}
          selectControl={control}
          name={"module"}
          options={modulePermissions ?? []}
        />
      </ModalForm>

      <div>
        <BreadCrumb
          title={{
            name: "Modules Permissions",
            route: `${NAVIGATION_ROUTES.MODULES}`,
          }}
          items={[
            {
              name: name,
              route: "",
            },
          ]}
        />
        <Box>
          <HStack
            justifyContent={"end"}
            position={"relative"}
            px={4}
            width={"100%"}
          >
            <Button
              leftIcon={<PlusIcon />}
              width={"auto"}
              position={"absolute"}
              top={4}
              onClick={onModalOpen}
            >
              Add Permission
            </Button>
          </HStack>
          <ModulePermission id={id} permissionList={permissionList} />
        </Box>
      </div>
    </>
  );
};

export default ModulePage;
