import { useForm } from "react-hook-form";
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
import { useLocation } from "react-router-dom";
import { getTypeId } from "@sikaai/utils/string";
import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  useAddSectionTopic,
  useDeleteSectionTopic,
  useGetSectionTopics,
  useGetSingleSectionTopic,
  useUpdateSingleSectionTopic,
} from "@sikaai/service/service-sectionTopics";
import { BreadCrumb } from "@sikaai/components/common/breadCrumb";
import {
  isPermissionAvailable,
  tableActionPermission,
} from "@sikaai/utils/constant";
import { lmsPermssions } from "@sikaai/utils/enum/Subject";
import { useInitData } from "@sikaai/context/index";

const initialValue = {
  topic_name: "",
};

const validationSchema = Yup.object({
  topic_name: Yup.string()
    .required("Topic Name is required.")
    .max(20, "Topic Name cannot exceed 20 character."),
});

export const SectionTopics = () => {
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: initialValue,
    resolver: yupResolver(validationSchema),
  });
  const [updateId, setUpdateId] = useState("");
  const location = useLocation();
  const { id } = getTypeId(location.pathname);
  const [searchValue, setSearchValue] = useState("");
  const { type } = location.state as Record<string, string>;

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

  const initData = useInitData();

  const { data: tableData, isLoading: isDataLoading } = useGetSectionTopics({
    id,
  });
  const { data: singleData } = useGetSingleSectionTopic({ id: updateId });
  const { mutateAsync: updateSectionTopic, isLoading: updateLoading } =
    useUpdateSingleSectionTopic();
  const { mutateAsync: addSectionTopic, isLoading: addLoading } =
    useAddSectionTopic();
  const { mutateAsync: deleteSectionTopic, isLoading: deleteLoading } =
    useDeleteSectionTopic();

  const onAddNewSectionTopic = async (data: typeof initialValue) => {
    try {
      await addSectionTopic({
        ...data,
        exam_pattern: id,
        is_active: true,
      });
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };

  const onUpdateSectionTopic = async (data: typeof initialValue) => {
    try {
      await updateSectionTopic({
        id: updateId,
        data: {
          ...data,
          exam_pattern: id,
        },
      });
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };

  const onDeleteSectionTopic = async (id: string) => {
    try {
      await deleteSectionTopic({ id });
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
        Header: "Section Topic",
        accessor: "topic_name",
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
                  ActionFunction: onEdit,
                  permission: "update",
                  data: initData?.data?.permissions[lmsPermssions[type]],
                })}
                onDelete={tableActionPermission({
                  ActionFunction: onDelete,
                  permission: "update",
                  data: initData?.data?.permissions[lmsPermssions[type]],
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
    if (singleData) {
      reset({
        topic_name: singleData?.topic_name,
      });
    }
  }, [singleData]);
  return (
    <div>
      <ModalForm
        isModalOpen={isModalOpen}
        title={updateId ? "Edit Topic" : "Add Topic"}
        closeModal={onCloseHandler}
        resetButttonText={"Cancel"}
        submitButtonText={updateId ? "Update" : "Add"}
        isLoading={updateLoading || addLoading}
        submitHandler={handleSubmit(
          updateId ? onUpdateSectionTopic : onAddNewSectionTopic
        )}
      >
        <FormControl
          control={"input"}
          size="md"
          register={register}
          name={"topic_name"}
          placeholder={"Enter Topic Name"}
          label={"Topic Name"}
          isRequired
          borderRadius="6px"
          error={errors?.topic_name?.message || ""}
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
        submitHandler={() => onDeleteSectionTopic(updateId)}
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
          name: "LMS",
          route: "",
        }}
        items={[
          {
            name: `Exam Pattern`,
            route: ``,
          },
          {
            name: `Section Topics`,
            route: ``,
          },
        ]}
      />
      <Box bgColor={sikaai_colors.white} p={4} borderRadius={"8px"}>
        <Text
          color={sikaai_colors.primary_500}
          fontSize={"lg"}
          fontWeight={"bold"}
        >
          Section Topic lists
        </Text>

        {isPermissionAvailable({
          permission: "update",
          data: initData?.data?.permissions[lmsPermssions[type]],
        }) && (
          <Flex justifyContent={"end"} position={"relative"}>
            <Button
              leftIcon={<PlusIcon />}
              width={"auto"}
              onClick={onModalOpen}
              position={"absolute"}
              top={8}
            >
              Add Topic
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
