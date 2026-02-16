import {
  Box,
  Button,
  HStack,
  Spinner,
  Stack,
  Text,
  useDisclosure,
} from "@chakra-ui/react";
import { PlusIcon, WarningYellow } from "@sikaai/assets/svgs";
import { BreadCrumb } from "@sikaai/components/common/breadCrumb";
import ModalForm from "@sikaai/components/common/Modal/Modal";
import DataTable from "@sikaai/components/common/table";
import TableActions from "@sikaai/components/common/table/TableActions";
import FormControl from "@sikaai/components/form/FormControl";
import { useInitData } from "@sikaai/context/index";
import { NAVIGATION_ROUTES } from "@sikaai/routes/routes.constant";
import {
  useGetCourseList,
  useGetLmsCourseList,
  useUpdateSingleCourse,
} from "@sikaai/service/sikaai-course";
import { sikaai_colors } from "@sikaai/theme/color";
import {
  isPermissionAvailable,
  tableActionPermission,
} from "@sikaai/utils/constant";
import { getDescription } from "@sikaai/utils/DescriptionText";
import { formatSelectOptions } from "@sikaai/utils/FormatOptions";
import { removeEmpty } from "@sikaai/utils/object";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { generatePath, useNavigate } from "react-router-dom";
import { CellProps } from "react-table";

const initialValue = {
  courseId: "",
};

const LMSCourse = () => {
  const { register, control, handleSubmit, reset } = useForm({
    defaultValues: initialValue,
  });
  const navigate = useNavigate();

  const [searchValue, setSearchValue] = useState("");

  const [updateId, setUpdateId] = useState("");

  const initData = useInitData();

  const {
    isOpen: deleteOpen,
    onOpen: onDeleteOpen,
    onClose: onDeleteClose,
  } = useDisclosure();

  const {
    isOpen: isModalOpen,
    onOpen: onModalOpen,
    onClose: onModalClose,
  } = useDisclosure();

  // React queries
  const { data: tableData, isFetching: tableDataFetching } =
    useGetLmsCourseList();

  const { mutateAsync: updateCourse, isLoading: updateLoading } =
    useUpdateSingleCourse(true);

  const { data: courseList } = useGetCourseList({
    enabled: true,
    search: "",
    course_type: "lms",
  });

  // React queries end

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
        Header: "University",
        accessor: "university_name",
      },

      {
        Header: "Description",
        accessor: "description",
        Cell: ({ value }: { value: string }) => {
          return getDescription(value);
        },
      },

      {
        Header: "Action",
        Cell: ({
          row,
        }: CellProps<{ id: string; service_type: string; name: string }>) => {
          const onView = () => {
            navigate(
              generatePath(NAVIGATION_ROUTES.LMSCOURSEDETAIL, {
                course_id: row?.original?.id,
              }),
              {
                state: {
                  name: row?.original?.name,
                },
              }
            );
          };
          const onDelete = () => {
            setUpdateId(row.original?.id);
            onDeleteOpen();
          };

          return (
            <Stack alignItems={"flex-start"}>
              <TableActions
                onView={onView}
                onDelete={tableActionPermission({
                  data: initData?.data?.permissions["course_lms"],
                  ActionFunction: onDelete,
                  permission: "delete",
                })}
              />
            </Stack>
          );
        },
      },
    ],
    [tableDataFetching, initData]
  );
  const onUpdateCourse = async ({
    is_lms,
    courseId,
  }: {
    is_lms: boolean;
    courseId: string;
  }) => {
    try {
      const refinedData = removeEmpty({
        id: courseId,
        data: {
          is_lms,
        },
      });
      await updateCourse({
        id: refinedData.id,
        data: refinedData.data,
        course_type: "lms",
      });
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };

  const onCloseHandler = () => {
    reset({ courseId: "" });
    setUpdateId("");
    onModalClose();
    onDeleteClose();
  };

  const courseOption = formatSelectOptions({
    data: courseList,
    labelKeys: ["name"],
    valueKey: "id",
  });

  tableDataFetching && <Spinner />;

  return (
    <>
      <ModalForm
        isModalOpen={isModalOpen}
        title={`Add LMS Course`}
        closeModal={onCloseHandler}
        resetButttonText={"Cancel"}
        submitButtonText={updateId ? "Update" : "Add"}
        isLoading={updateLoading}
        submitHandler={handleSubmit(({ courseId }) =>
          onUpdateCourse({ is_lms: true, courseId })
        )}
      >
        <FormControl
          control={"select"}
          options={courseOption ?? []}
          size={"md"}
          name={"courseId"}
          placeholder={"Courses"}
          register={register}
          selectControl={control}
        />
      </ModalForm>
      <ModalForm
        isModalOpen={deleteOpen}
        closeModal={onCloseHandler}
        resetButttonText={"Cancel"}
        submitButtonText={"Confirm"}
        isLoading={updateLoading}
        modalSize="xs"
        footerJustify="space-between"
        submitHandler={() =>
          onUpdateCourse({ is_lms: false, courseId: updateId })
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

      <BreadCrumb
        title={{
          name: "LMS",
          route: "",
        }}
        items={[
          {
            name: "Course Data",
            route: `${NAVIGATION_ROUTES.COURSE_LIST}`,
          },
        ]}
      />
      <Box bgColor={sikaai_colors.white} p={8} borderRadius={"8px"}>
        <HStack
          justifyContent={"end"}
          position={"relative"}
          px={4}
          width={"100%"}
        >
          {isPermissionAvailable({
            data: initData?.data?.permissions["course_lms"],
            permission: "write",
          }) && (
            <Button
              leftIcon={<PlusIcon />}
              width={"auto"}
              position={"absolute"}
              top={4}
              onClick={onModalOpen}
            >
              Add Course
            </Button>
          )}
        </HStack>
        <DataTable
          data={tableData || []}
          loading={tableDataFetching}
          columns={columns}
          searchText={searchValue}
          setSearchValue={setSearchValue}
          isSearch
        />
      </Box>
    </>
  );
};

export default LMSCourse;
