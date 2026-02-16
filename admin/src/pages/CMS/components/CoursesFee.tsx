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
import { sikaai_colors } from "@sikaai/theme/color";
import { getTypeId } from "@sikaai/utils/string";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useLocation } from "react-router-dom";
import { CellProps } from "react-table";
import { TitleComponent } from "./TitleComponent";

import {
  useAddCoursesFee,
  useDeleteCoursesFee,
  useGetCourseByCollege,
  useGetCoursesFee,
  useGetSinlgeCourse,
  useUpdateSingleCourse,
} from "@sikaai/service/service-coursesFee";
import { formatSelectOptions } from "@sikaai/utils/FormatOptions";
import {
  isPermissionAvailable,
  tableActionPermission,
} from "@sikaai/utils/constant";
import { useInitData } from "@sikaai/context/index";
import { cmsPermissions } from "@sikaai/utils/enum/Subject";

const initialValue = {
  course_fee: "",
  college: "",
  course: "",
};

export const CoursesFee = ({ code }: { code: string }) => {
  const { register, reset, handleSubmit, control } = useForm({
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

  const { data: tableData, isLoading: isDataLoading } = useGetCoursesFee({
    id,
    type,
  });
  const { data: singleCourseFee } = useGetSinlgeCourse(updateId);
  const { mutateAsync: updateCourseFee, isLoading: updateLoading } =
    useUpdateSingleCourse();
  const { mutateAsync: addCourseFee, isLoading: addLoading } =
    useAddCoursesFee();
  const { mutateAsync: deleteCourseFee, isLoading: deleteLoading } =
    useDeleteCoursesFee();

  const { data: courseList } = useGetCourseByCollege({
    enabled: isModalOpen,
    id,
  });

  const onAddCourseFee = async (data: typeof initialValue) => {
    try {
      await addCourseFee({
        ...data,
        slug: id,
      });
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };

  const onUpdateCourseFee = async (data: typeof initialValue) => {
    try {
      await updateCourseFee({
        id: updateId,
        data: {
          ...data,
          slug: id,
        },
      });
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };

  const onDeleteCourseFee = async (id: string) => {
    try {
      await deleteCourseFee(id);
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
        Header: "Title",
        accessor: "course_name",
      },
      {
        Header: "Fee",
        accessor: "course_fee",
      },
      {
        Header: "Description",
        accessor: "course_description",
        Cell: ({ row }: CellProps<{ course_description: string }>) => {
          return <Text noOfLines={2}>{row?.original?.course_description}</Text>;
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

  const collegeOptions = formatSelectOptions({
    data: courseList,
    labelKeys: ["name"],
    valueKey: "id",
  });

  const onCloseHandler = () => {
    reset({});
    setUpdateId("");
    onModalClose();
    onDeleteClose();
  };

  useEffect(() => {
    if (singleCourseFee) {
      reset({
        course_fee: singleCourseFee.course_fee,
        college: singleCourseFee.college,
        course: singleCourseFee.course,
      });
    }
  }, [singleCourseFee]);
  return (
    <div>
      <ModalForm
        isModalOpen={isModalOpen}
        title={updateId ? "Edit Courses & Fee" : "Add Courses & Fee"}
        closeModal={onCloseHandler}
        resetButttonText={"Cancel"}
        submitButtonText={updateId ? "Edit" : "Add"}
        isLoading={updateLoading || addLoading}
        submitHandler={handleSubmit(
          updateId ? onUpdateCourseFee : onAddCourseFee
        )}
      >
        <FormControl
          control={"input"}
          size="md"
          register={register}
          name={"course_fee"}
          placeholder={"Enter Course Fee"}
          label={"Course Fee"}
          isRequired
          borderRadius="6px"
          type="number"
          min={0}
          onWheel={(e: React.WheelEvent<HTMLInputElement>) =>
            e.target instanceof HTMLElement && e.target.blur()
          }
        />

        <FormControl
          control={"select"}
          options={collegeOptions ?? []}
          size={"md"}
          name={"course"}
          label={"Course"}
          placeholder={"Course"}
          register={register}
          selectControl={control}
          isRequired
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
        submitHandler={() => onDeleteCourseFee(updateId)}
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

      <TitleComponent code={code} id={id} type={type} heading="Course & Fee" />

      <Box mt={10}>
        <Text
          color={sikaai_colors.primary_500}
          fontSize={"lg"}
          fontWeight={"bold"}
        >
          Courses & Fees list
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
              Add Courses & Fees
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
