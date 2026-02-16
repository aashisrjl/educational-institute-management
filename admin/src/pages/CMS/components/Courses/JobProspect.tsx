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

import {
  useGetSingeJobCMS,
  useUpdateSingleJobCMS,
  usePostJobCMS,
  useDeleteJobCMS,
  useGetJobForCourse,
} from "@sikaai/service/service-jobprospect";
import { useLocation } from "react-router-dom";
import { getTypeId } from "@sikaai/utils/string";
import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useInitData } from "@sikaai/context/index";
import {
  isPermissionAvailable,
  tableActionPermission,
} from "@sikaai/utils/constant";

const initialValue = {
  job_name: "",
  description: "",
  course: "",
};

const validationSchema = Yup.object({
  description: Yup.string()
    .required("Job Description is required.")
    .max(175, "Job Description cannot exceed 175 character."),
});

export const JobProspect = () => {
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

  const { data: tableData, isLoading: isDataLoading } = useGetJobForCourse(id);
  const { data: singleCourse } = useGetSingeJobCMS(updateId);
  const { mutateAsync: updateCourse, isLoading: updateLoading } =
    useUpdateSingleJobCMS();
  const { mutateAsync: addJobs, isLoading: addLoading } = usePostJobCMS();
  const { mutateAsync: deleteJob, isLoading: deleteLoading } =
    useDeleteJobCMS();

  const onAddNewJob = async (data: typeof initialValue) => {
    try {
      await addJobs({
        ...data,
        course: id,
      });
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };

  const onUpdateJob = async (data: typeof initialValue) => {
    try {
      await updateCourse({
        id: updateId,
        data: {
          ...data,
          course: id,
        },
      });
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };

  const onDeleteJobs = async (id: string) => {
    try {
      await deleteJob(id);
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
        Header: "Job Name",
        accessor: "job_name",
      },

      {
        Header: "Description",
        Cell: ({ row }: CellProps<{ description: string }>) => {
          const description = row.original?.description;
          return <Text noOfLines={2}>{description}</Text>;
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
                  data: initData?.data?.permissions["course_cms"],
                  permission: "update",
                  ActionFunction: onEdit,
                })}
                onDelete={tableActionPermission({
                  data: initData?.data?.permissions["course_cms"],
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
    if (singleCourse) {
      reset({
        description: singleCourse.description,
        job_name: singleCourse.job_name,
      });
    }
  }, [singleCourse]);

  return (
    <div>
      <ModalForm
        isModalOpen={isModalOpen}
        title={updateId ? "Edit Job" : "Add Job"}
        closeModal={onCloseHandler}
        resetButttonText={"Cancel"}
        submitButtonText={updateId ? "Update" : "Add"}
        isLoading={updateLoading || addLoading}
        submitHandler={handleSubmit(updateId ? onUpdateJob : onAddNewJob)}
      >
        <FormControl
          control={"input"}
          size="md"
          register={register}
          name={"job_name"}
          placeholder={"Enter Job Name"}
          label={"Job Name"}
          isRequired
          borderRadius="6px"
        />

        <FormControl
          control={"textArea"}
          size="md"
          register={register}
          name={"description"}
          placeholder={"Enter Job Description"}
          label={"Job Description"}
          isRequired
          borderRadius="6px"
          error={errors?.description?.message || ""}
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
        submitHandler={() => onDeleteJobs(updateId)}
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

      {/* <TitleComponent code="FAQ" id="1" type="course" heading="Job Prospects" /> */}

      <Box mt={4}>
        <Text
          color={sikaai_colors.primary_500}
          fontSize={"lg"}
          fontWeight={"bold"}
        >
          Job lists
        </Text>
        {isPermissionAvailable({
          data: initData?.data?.permissions["course_cms"],
          permission: "update",
        }) && (
          <Flex justifyContent={"end"}>
            <Button
              leftIcon={<PlusIcon />}
              width={"auto"}
              onClick={onModalOpen}
            >
              Add Job
            </Button>
          </Flex>
        )}
      </Box>
      <DataTable
        data={tableData || []}
        loading={isDataLoading}
        columns={columns}
        onAction={onModalOpen}
        //   searchText={searchValue}
        //   setSearchValue={setSearchValue}
      />
    </div>
  );
};
