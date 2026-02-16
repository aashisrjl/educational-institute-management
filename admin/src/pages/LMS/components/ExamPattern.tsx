import {
  Box,
  Button,
  Flex,
  Stack,
  Text,
  useDisclosure,
} from "@chakra-ui/react";
import { PlusIcon, WarningYellow } from "@sikaai/assets/svgs";
import ModalForm from "@sikaai/components/common/Modal/Modal";
import DataTable from "@sikaai/components/common/table";
import TableActions from "@sikaai/components/common/table/TableActions";
import FormControl from "@sikaai/components/form/FormControl";
import {
  useAddExamPattern,
  useDeleteExamPattern,
  useGetExamPattern,
  useGetSingleExamPattern,
  useUpdateSingleExamPattern,
} from "@sikaai/service/service-syllabusLms";
import { sikaai_colors } from "@sikaai/theme/color";
import { getTypeId } from "@sikaai/utils/string";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { generatePath, useLocation, useNavigate } from "react-router-dom";
import { CellProps } from "react-table";
import { TitleComponent } from "./TitleComponent";
import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { NAVIGATION_ROUTES } from "@sikaai/routes/routes.constant";
import { useInitData } from "@sikaai/context/index";
import {
  isPermissionAvailable,
  tableActionPermission,
} from "@sikaai/utils/constant";
import { lmsPermssions } from "@sikaai/utils/enum/Subject";

const validationSchema = Yup.object({
  number_of_questions: Yup.string()
    .required("This field is required")
    .matches(/^\d+$/, "Can contain number only"),
  maximum_marks: Yup.string()
    .required("This field is required")
    .matches(/^\d+$/, { message: "Can contain number only" }),
  section_name: Yup.string()
    .required("Topic Name is required.")
    .max(20, "Topic Name cannot exceed 20 character."),
});

const initialValue = {
  section_name: "",
  number_of_questions: "",
  maximum_marks: "",
};

export const ExamPattern = () => {
  const [searchValue, setSearchValue] = useState("");
  const navigate = useNavigate();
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
  const initData = useInitData();
  const { id, type } = getTypeId(location.pathname);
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

  const { data: tableData, isLoading: isDataLoading } = useGetExamPattern({
    entityType: type,
    id,
  });
  const { data: singleData } = useGetSingleExamPattern({
    id: updateId,
    entityType: type,
    entityId: id,
  });
  const { mutateAsync: updateSyllabus, isLoading: updateLoading } =
    useUpdateSingleExamPattern();
  const { mutateAsync: addSyllabus, isLoading: addLoading } = useAddExamPattern(
    {
      id,
      type,
    }
  );
  const { mutateAsync: deleteSyllabus, isLoading: deleteLoading } =
    useDeleteExamPattern();

  const onAddSyllabus = async (data: typeof initialValue) => {
    try {
      await addSyllabus({
        ...data,
      });
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };

  const onUpdateSyllabus = async (data: typeof initialValue) => {
    try {
      await updateSyllabus({
        id: updateId,
        data: { ...data, entity_id: id, entity_type: type },
      });
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };

  const onDeleteSyllabus = async (data: {
    id: string;
    entityId: string;
    entityType: string;
  }) => {
    try {
      await deleteSyllabus(data);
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

      { Header: "Section", accessor: "section_name" },
      { Header: "Number of Question", accessor: "number_of_questions" },
      { Header: "Maximum Marks", accessor: "maximum_marks" },
      {
        Header: "Action",
        Cell: ({ row }: CellProps<{ id: string }>) => {
          const onEdit = () => {
            setUpdateId(row.original?.id);
            onModalOpen();
          };
          const onDelete = () => {
            setUpdateId(row.original?.id);
            onDeleteOpen();
          };

          const onView = () => {
            navigate(
              generatePath(NAVIGATION_ROUTES.LMSSECTIONTOPIC, {
                exam_pattern: row.original?.id,
              }),
              {
                state: { type },
              }
            );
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
                onSectionView={onView}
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
        section_name: singleData?.section_name,
        number_of_questions: singleData?.number_of_questions,
        maximum_marks: singleData?.maximum_marks,
      });
    }
  }, [singleData]);
  return (
    <div>
      <ModalForm
        isModalOpen={isModalOpen}
        title={updateId ? `Edit Syllabus Detail` : `Add Syllabus Detail`}
        closeModal={onCloseHandler}
        resetButttonText={"Cancel"}
        submitButtonText={updateId ? "Update" : "Add"}
        isLoading={updateLoading || addLoading}
        submitHandler={handleSubmit(
          updateId ? onUpdateSyllabus : onAddSyllabus
        )}
      >
        <Flex gap={3}>
          <FormControl
            control={"input"}
            size="md"
            register={register}
            name={"section_name"}
            placeholder={"Enter Question"}
            label={"Section Name"}
            isRequired
            borderRadius="6px"
            error={errors.section_name?.message || ""}
          />
        </Flex>
        <FormControl
          control={"input"}
          size="md"
          register={register}
          name={"number_of_questions"}
          placeholder={"Enter Number of Questions"}
          label={"Number of Questions"}
          isRequired
          borderRadius="6px"
          error={errors.number_of_questions?.message || ""}
        />
        <FormControl
          control={"input"}
          size="md"
          register={register}
          name={"maximum_marks"}
          placeholder={"Enter Maximum Marks"}
          label={"Maximum Marks"}
          isRequired
          borderRadius="6px"
          error={errors.maximum_marks?.message || ""}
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
        submitHandler={() =>
          onDeleteSyllabus({ entityId: id, entityType: type, id: updateId })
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

      <TitleComponent
        code="syllabus"
        id={id}
        type={type === "course" ? "lmscourse" : type}
        heading={"Syllabus"}
      />

      <Box mt={10}>
        <Text
          color={sikaai_colors.primary_500}
          fontSize={"lg"}
          fontWeight={"bold"}
        >
          Syllabus lists {"[Exam Patterns]"}
        </Text>

        {isPermissionAvailable({
          permission: "update",
          data: initData?.data?.permissions[lmsPermssions[type]],
        }) && (
          <Flex justifyContent={"end"} position={"relative"}>
            <Button
              top={4}
              leftIcon={<PlusIcon />}
              width={"auto"}
              onClick={onModalOpen}
              position={"absolute"}
            >
              Add Syllabus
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
