import { Flex, Grid, Stack, Text, useDisclosure } from "@chakra-ui/react";
import { BreadCrumb } from "@sikaai/components/common/breadCrumb";
import ModalForm from "@sikaai/components/common/Modal/Modal";
import DataTable from "@sikaai/components/common/table";
import TableActions from "@sikaai/components/common/table/TableActions";
import FormControl from "@sikaai/components/form/FormControl";
import Skeleton from "@sikaai/components/skeleton";
import { NAVIGATION_ROUTES } from "@sikaai/routes/routes.constant";
import {
  useGetCourse,
  useGetCourseById,
  useUpdateCourse,
} from "@sikaai/service/sikaai-course";
import { sikaai_colors } from "@sikaai/theme/color";
import httpStatus from "http-status";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { CellProps } from "react-table";
import { yupResolver } from "@hookform/resolvers/yup";
import { getDescription } from "@sikaai/utils/DescriptionText";
import { getCourseReqBody, ICourseReq } from "@sikaai/request_body/Course";
import { getCourseSchema } from "@sikaai/schema/Course";

const defaultValues = {
  name: "",
  description: "",
  total_questions: 0,
  deduction_mark: "",
  time_limit: 0,
};

const vaidationSchema = getCourseSchema();

const Courses = () => {
  const [courseId, setCourseId] = useState("");
  const [edit, setEdit] = useState(false);

  const {
    isOpen: isModalOpen,
    onOpen: onModalOpen,
    onClose: onModalClose,
  } = useDisclosure();

  const navigate = useNavigate();

  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: defaultValues,
    resolver: yupResolver(vaidationSchema),
  });

  // For customized breadcrumb
  const { service = "", serviceId = "" } = useParams();
  const decodedService = decodeURIComponent(service);
  const encodedService = encodeURIComponent(service);
  //

  // react queries
  const { data: tableData = [], isFetching } = useGetCourse(serviceId);
  const { data: course, isFetching: isFetchingCourse } =
    useGetCourseById(courseId);
  const { mutateAsync: createCourse, isLoading: isUpdatingCourse } =
    useUpdateCourse();
  // react queries end

  const columns = useMemo(
    () => [
      {
        Header: "S.N.",
        accessor: (_: any, index: number) => `${index + 1}.`,
      },
      { Header: "Courses", accessor: "name" },
      {
        Header: "Description",
        accessor: "description",
        Cell: ({ value }: { value: string }) => {
          return getDescription(value);
        },
      },
      { Header: "Total Marks", accessor: "course_info.total_questions" },
      { Header: "Negative Marking", accessor: "course_info.deduction_mark" },
      { Header: "Timer", accessor: "course_info.time_limit" },
      {
        Header: "Created Date",
        accessor: "created_at",
        Cell: ({ row }: CellProps<{ created_at: string }>) => {
          const date = row.original?.created_at.substring(0, 10);
          return date;
        },
      },
      {
        Header: "Action",
        Cell: ({ row }: CellProps<{ name: string; id: string }>) => {
          const encodedName = encodeURIComponent(row.original?.name);
          const onEdit = () => {
            setCourseId(row.original?.id);
            setEdit(true);
            onModalOpen();
          };
          // const onDelete = () => {
          //   console.log("here");
          // };
          const onSetting = () => {
            navigate(
              `${NAVIGATION_ROUTES.SUBJECTS}/${encodedService}/${serviceId}/${encodedName}/${row.original.id}`
            );
          };
          const onShowQues = () => {
            navigate(
              `${NAVIGATION_ROUTES.MODEL_SET}/${encodedService}/${serviceId}/${encodedName}/${row.original?.id}`
            );
          };
          return (
            <Stack alignItems={"flex-start"}>
              <TableActions
                onEdit={onEdit}
                onSetting={onSetting}
                onShowQues={onShowQues}
                // onDelete={onDelete}
              />
            </Stack>
          );
        },
      },
    ],
    []
  );

  const onSubmitHandler = async (courseDetails: ICourseReq) => {
    const data = getCourseReqBody({ courseId, courseDetails });
    const response = await createCourse(data);
    try {
      if (response?.status === httpStatus.OK) {
        setEdit(false);
        setCourseId("");
        onModalClose();
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    if (course) {
      reset({
        ...defaultValues,
        name: course?.name,
        description: course?.description,
        total_questions: course?.course_info?.total_questions,
        deduction_mark: course?.course_info?.deduction_mark,
        time_limit: +course?.course_info?.time_limit_in_seconds / 60,
      });
    }
  }, [course, edit]);

  return (
    <>
      <BreadCrumb
        title={{
          name: "Admission Test",
          route: `${NAVIGATION_ROUTES.ADMISSION_TEST}`,
        }}
        items={[
          {
            name: decodedService || "",
            route: "",
          },
        ]}
      />
      <DataTable
        columns={columns}
        data={tableData || []}
        loading={isFetching}
        // btnText={"Add new course"}
        // onAction={onModalOpen}
      />
      <ModalForm
        isLoading={isUpdatingCourse}
        title={"Edit new course"}
        isModalOpen={isModalOpen}
        closeModal={() => {
          reset(defaultValues);
          setEdit(false);
          onModalClose();
        }}
        resetButttonText={"Cancel"}
        submitHandler={handleSubmit(onSubmitHandler)}
        submitButtonText={edit ? "Update" : "Add"}
      >
        {isFetchingCourse ? (
          <Skeleton count={4} height={"40px"} />
        ) : (
          <>
            <Grid templateColumns="repeat(4, 1fr)" gap={6}>
              <FormControl
                // disabled
                control="input"
                type="number"
                name="total_questions"
                register={register}
                label={"Total Questions"}
                placeholder={"Total questions"}
                color={sikaai_colors.primary}
                error={errors?.total_questions?.message ?? ""}
              />

              <FormControl
                control="input"
                type="number"
                name="deduction_mark"
                steps={0.1}
                register={register}
                label={"Negative Marking"}
                placeholder={"Negative marking"}
                color={sikaai_colors.primary}
                error={errors?.deduction_mark?.message ?? ""}
              />

              <Flex alignItems={"center"} gap={2}>
                <FormControl
                  control="input"
                  type="number"
                  name="time_limit"
                  register={register}
                  label={"Set Timer"}
                  placeholder={"Set timer"}
                  color={sikaai_colors.primary}
                  error={errors?.time_limit?.message ?? ""}
                />
                <Text mt={9} fontWeight={400} fontSize={"14px"}>
                  Minutes
                </Text>
              </Flex>
            </Grid>
            <FormControl
              control="input"
              type="text"
              name="name"
              register={register}
              label={"Course Name"}
              placeholder={"Course name"}
              error={errors?.name?.message ?? ""}
            />
            <FormControl
              control="textArea"
              type="text"
              name="description"
              register={register}
              label={"Description"}
              placeholder={"Description"}
              error={errors?.description?.message ?? ""}
            />
          </>
        )}
      </ModalForm>
    </>
  );
};

export default Courses;
