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
import { useLocation, useParams } from "react-router-dom";
import { CellProps } from "react-table";
import { sikaai_colors } from "@sikaai/theme/color";
import { PlusIcon, WarningYellow } from "@sikaai/assets/svgs";
import {
  useDeteleSection,
  useEditSection,
  useGetSectionDetail,
  useGetSectionTest,
  usePostSection,
} from "@sikaai/service/service-section";
import { useInitData } from "@sikaai/context/index";
import {
  isPermissionAvailable,
  tableActionPermission,
} from "@sikaai/utils/constant";

const initialValue = {
  name: "",
  code: "",
  description: "",
};

interface LocationState {
  university: {
    id: string;
    name: string;
  };
  testName: string;
}

const SectionPage = () => {
  const [searchValue, setSearchValue] = useState("");
  const { testId = "" } = useParams();
  const { university, testName } = useLocation().state as LocationState;
  const { name } = university; //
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
        Header: "Description",
        accessor: "description",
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
                  permission: "update",
                  ActionFunction: onEdit,
                  data: initData?.data?.permissions["admission_test"],
                })}
                onDelete={tableActionPermission({
                  permission: "update",
                  ActionFunction: onDelete,
                  data: initData?.data?.permissions["admission_test"],
                })}
              />
            </Stack>
          );
        },
      },
    ],
    []
  );

  // React queries
  const { data: sectionList, isLoading: sectionLoading } =
    useGetSectionTest(testId);
  const addSection = usePostSection();
  const { mutateAsync: deleteSection, isLoading: deleteLoading } =
    useDeteleSection();
  const { data: singleSection } = useGetSectionDetail(updateId);
  const { mutateAsync: updateSection, isLoading: updateLoading } =
    useEditSection();
  const {
    isOpen: deleteOpen,
    onOpen: onDeleteOpen,
    onClose: onDeleteClose,
  } = useDisclosure();

  // React queries end
  const onAddSection = async (data: typeof initialValue) => {
    try {
      await addSection.mutateAsync({
        ...data,
        admission_test: testId,
      });
      onCloseHandler();
    } catch (error) {
      console.log(error);
    }
  };

  const onUpdateSection = async (data: typeof initialValue) => {
    try {
      await updateSection({
        id: updateId,
        data: {
          ...data,
          admission_test: testId,
        },
      });
      onCloseHandler();
    } catch (error) {
      console.log(error);
    }
  };

  const onDeleteSection = async (id: string) => {
    try {
      await deleteSection(id);
      onCloseHandler();
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (singleSection) {
      reset({
        code: singleSection.code,
        name: singleSection.name,
        description: singleSection.description,
      });
    }
  }, [updateId, isEdit, singleSection]);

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
        closeModal={onCloseHandler}
        resetButttonText={"Cancel"}
        submitButtonText={"Confirm"}
        isLoading={deleteLoading}
        modalSize="xs"
        footerJustify="space-between"
        submitHandler={() => onDeleteSection(updateId)}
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
        title={isEdit ? "Edit Section" : "Add Section"}
        closeModal={onCloseHandler}
        resetButttonText={"Cancel"}
        submitButtonText={isEdit ? "Update" : "Add"}
        isLoading={updateLoading || addSection.isLoading}
        submitHandler={handleSubmit(isEdit ? onUpdateSection : onAddSection)}
      >
        <Flex gap={3}>
          <FormControl
            control={"input"}
            size="md"
            register={register}
            name={"name"}
            placeholder={"Enter Section Name"}
            label={"Section Name"}
            isRequired
            borderRadius="6px"
          />
          <FormControl
            control={"input"}
            size="md"
            register={register}
            name={"code"}
            placeholder={"Enter Section Code"}
            label={"Section Code"}
            isRequired
            borderRadius="6px"
          />
        </Flex>
        <FormControl
          control={"textArea"}
          size="sm"
          register={register}
          name={"description"}
          placeholder={"Enter Setion Description"}
          label={"Description"}
          isRequired
          borderRadius="6px"
        />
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
            name: "Section Setup",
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
              Add Section
            </Button>
          </Flex>
        )}

        <DataTable
          data={sectionList || []}
          loading={sectionLoading}
          columns={columns}
          onAction={onModalOpen}
          searchText={searchValue}
          setSearchValue={setSearchValue}
        />
      </Box>
    </>
  );
};

export default SectionPage;
