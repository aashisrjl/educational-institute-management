import {
  Box,
  Flex,
  FormLabel,
  Image,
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
import {
  useCreateSubjects,
  useDeleteSubjects,
  useGetCourseSubjects,
  useUpdateCourseSubjects,
} from "@sikaai/service/service-itTraining";
import {
  useDeleteForm,
  useGetForm,
  useGetFormById,
} from "@sikaai/service/sikaai-form";
import { sikaai_colors } from "@sikaai/theme/color";
import httpStatus from "http-status";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useParams } from "react-router-dom";
import { CellProps } from "react-table";
import parse from "html-react-parser";
import { yupResolver } from "@hookform/resolvers/yup";
import { getDescription } from "@sikaai/utils/DescriptionText";
import { getNonQuestionnaireSchmema } from "@sikaai/schema/NonQuestionnaire";
import { getUserDetails } from "@sikaai/components/UserDetails";
import { AddImageIcon2 } from "@sikaai/assets/svgs";

const initialValue: {
  id: string;
  name: string;
  description: string;
  course_link: string;
  is_active: boolean;
  thumbnail: string | FileList;
} = {
  id: "",
  name: "",
  description: "",
  course_link: "",
  is_active: false,
  thumbnail: "",
};

const schema = getNonQuestionnaireSchmema();

const NonQuestionnaire = () => {
  const [isFirst, setIsFirst] = useState(false);
  const [searchSubject, setSearchSubject] = useState("");
  const [searchStudent, setSearchStudent] = useState("");
  const [editId, setEditId] = useState("");
  const [isEdit, setIsEdit] = useState(false);
  const { id = "", service = "" } = useParams();
  const [delId, setDelId] = useState("");

  // For customized breadcrumb
  const decodedService = decodeURIComponent(service);
  //

  const [modalId, setModalId] = useState("");
  const {
    isOpen: isModalOpen,
    onOpen: onModalOpen,
    onClose: onModalClose,
  } = useDisclosure();

  const {
    isOpen: isDelModalOpen,
    onOpen: onDelModalOpen,
    onClose: onDelModalClose,
  } = useDisclosure();

  const columns = useMemo(
    () => [
      {
        Header: "S.N.",
        accessor: (_: any, index: number) =>
          `${(pageParams.page - 1) * pageParams.limit + (index + 1)}.`,
      },
      {
        Header: "Full Name",
        accessor: "full_name",
      },
      {
        Header: "Email",
        accessor: "email",
      },
      {
        Header: "Address",
        accessor: "address",
      },
      {
        Header: "Phone Number",
        accessor: "phone_number",
      },
      {
        Header: "College",
        accessor: "college",
      },
      {
        Header: "Date",
        accessor: "created_at",
        Cell: ({ row }: CellProps<{ created_at: string }>) => {
          const date = row.original?.created_at.substring(0, 10);
          return date;
        },
      },
      {
        Header: "Action",
        Cell: ({ row }: CellProps<{ id: string }>) => {
          const onView = () => {
            setModalId(row.original?.id);
            onModalOpen();
          };
          const onDelete = () => {
            onDelModalOpen();
            setDelId(row.original?.id);
          };
          return (
            <Stack alignItems={"flex-start"}>
              <TableActions onView={onView} onDelete={onDelete} />
            </Stack>
          );
        },
      },
    ],
    []
  );

  const columnSubjects = [
    {
      Header: "S.N.",
      accessor: (_: any, index: number) => `${index + 1}.`,
    },
    {
      Header: "Subjects",
      accessor: "name",
    },
    {
      Header: "Description",
      accessor: "description",
      Cell: ({ value }: { value: string }) => {
        const newText = getDescription(value);
        return parse(newText);
      },
    },
    {
      Header: "Link",
      accessor: "course_link",
    },
    {
      Header: "Action",
      Cell: ({ row }: CellProps<{ id: string }>) => {
        const onEdit = () => {
          setEditId(row.original.id?.toString());
          setIsEdit(true);
          onSubjectModalOpen();
        };
        const onDelete = () => {
          onDelModalOpen();
          setDelId(row.original?.id);
          setIsFirst(true);
        };
        return (
          <Stack alignItems={"flex-start"}>
            <TableActions onEdit={onEdit} onDelete={onDelete} />
          </Stack>
        );
      },
    },
  ];
  const [pageParams, setPageParams] = useState({
    page: 1,
    limit: 10,
  });
  const pageChange = (page: number) => {
    setPageParams({ ...pageParams, page });
  };
  const pageSizeChange = (limit: number) => {
    setPageParams({ ...pageParams, limit, page: 1 });
  };
  // React queries
  const { data: tableData, isLoading: tableDataLoading } = useGetForm({
    id: id,
    page: pageParams.page,
    page_size: pageParams.limit,
  });
  const { data, isFetching } = useGetFormById({ id: modalId });
  const { data: subjectsData = [] } = useGetCourseSubjects();
  const { mutateAsync: updateSubjects } = useUpdateCourseSubjects();
  const { mutateAsync: createSubjects } = useCreateSubjects();
  const { mutateAsync: deleteSubjects } = useDeleteSubjects();
  const { mutateAsync: deleteStudentForm } = useDeleteForm();
  // React queries end

  const {
    register,
    reset,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: initialValue,
    resolver: yupResolver(schema),
  });

  function isValidURL(input: string) {
    const urlPattern = /^(ftp|http|https):\/\/[^ "]+$/;
    return urlPattern.test(input);
  }

  const thumbnailWatchValue = watch("thumbnail");

  const { handleSubmit: deleteHandleSubmit } = useForm();

  const {
    isOpen: isSubjectModalOpen,
    onOpen: onSubjectModalOpen,
    onClose: onSubjectModalClose,
  } = useDisclosure();

  const onCloseHandler = () => {
    reset(initialValue);
    setEditId("");
    setIsEdit(false);
    onSubjectModalClose();
  };

  useEffect(() => {
    if (editId) {
      const findEditData = subjectsData?.find(item => item.id == +editId);
      reset({
        name: findEditData?.name,
        description: findEditData?.description,
        course_link: findEditData?.course_link,
        thumbnail: findEditData?.thumbnail,
      });
    }
  }, [editId]);

  const onEditHandler = async ({ thumbnail, ...data }: typeof initialValue) => {
    const updateSubjectsResponse = await updateSubjects({
      ...data,
      ...(thumbnail instanceof FileList && {
        thumbnail: thumbnail[0],
      }),
      id: editId,
    });
    if (updateSubjectsResponse?.status == httpStatus.OK) {
      onCloseHandler();
    }
  };

  const onCreateHandler = async ({
    thumbnail,
    ...subjectDetails
  }: typeof initialValue) => {
    const response = await createSubjects({
      ...subjectDetails,
      thumbnail: thumbnail[0] as File,
    });
    if (response.status === httpStatus.CREATED) {
      onCloseHandler();
    }
  };

  const handleDelete = async (id: string) => {
    const response = await deleteSubjects(id);
    if (response.status === httpStatus.NO_CONTENT) {
      onDelModalClose();
      setIsFirst(false);
      setDelId("");
    }
  };

  const handleDeleteStudent = async (id: string) => {
    const response = await deleteStudentForm(id);
    if (response.status === httpStatus.NO_CONTENT) {
      onDelModalClose();
      setDelId("");
    }
  };

  return (
    <>
      <BreadCrumb
        title={{
          name: "Admission Test",
          route: `${NAVIGATION_ROUTES.ADMISSION_TEST}`,
        }}
        items={[
          {
            name: decodedService,
            route: `${NAVIGATION_ROUTES.NON_QUESTIONNAIRE}/${decodedService}/${id}`,
          },
        ]}
      />
      <Text
        color={sikaai_colors.primary}
        fontWeight={600}
        fontSize={"16px"}
        mb={3}
      >
        Subjects
      </Text>
      <Flex direction={"column"} gap={5}>
        <DataTable
          isSearch
          data={subjectsData}
          columns={columnSubjects}
          btnText={"Add Subjects"}
          onAction={onSubjectModalOpen}
          searchText={searchSubject}
          setSearchValue={setSearchSubject}
        />
        <DataTable
          isSearch
          data={tableData?.results || []}
          loading={tableDataLoading}
          columns={columns}
          searchText={searchStudent}
          setSearchValue={setSearchStudent}
          paginationProps={{
            queryPageIndex: pageParams.page,
            queryPageSize: pageParams.limit,
            totalCount: tableData?.count ?? 0,
            pageChange: pageChange,
            pageSizeChange: pageSizeChange,
          }}
        />

        <ModalForm
          isLoading={isFetching}
          isModalOpen={isModalOpen}
          title={"Students Details"}
          closeModal={onModalClose}
        >
          {data && getUserDetails({ data })}
        </ModalForm>
        <ModalForm
          title={isEdit ? "Edit" : "Add"}
          isModalOpen={isSubjectModalOpen}
          closeModal={onCloseHandler}
          resetButttonText={"Cancel"}
          submitButtonText={isEdit ? "Update" : "Create"}
          submitHandler={
            isEdit ? handleSubmit(onEditHandler) : handleSubmit(onCreateHandler)
          }
        >
          <FormControl
            register={register}
            control={"input"}
            size={"lg"}
            name={"name"}
            placeholder={"Enter subject name"}
            label={"Subject"}
            error={errors.name?.message}
            isRequired
          />
          <FormControl
            register={register}
            control={"editor"}
            size={"lg"}
            name={"description"}
            placeholder={"Type here"}
            label={"Description"}
            data={watch("description")}
            onChange={(data: string) => setValue("description", data)}
            error={errors.description?.message}
            isRequired
          />
          <FormControl
            register={register}
            control={"input"}
            size={"lg"}
            name={"course_link"}
            placeholder={"Enter the link"}
            label={"Link"}
            error={errors.course_link?.message}
            isRequired
          />

          <FormLabel fontSize={"18px"}>
            Upload thumbnails{" "}
            <span style={{ color: sikaai_colors.red }}>*</span>
          </FormLabel>
          <Box width={"6.5%"} display="flex" gap={"2"} alignItems={"center"}>
            <FormLabel
              htmlFor="image"
              style={{ alignSelf: "center" }}
              border={`2px dashed ${sikaai_colors.gray_border}`}
              width="50px"
              cursor={"pointer"}
            >
              <AddImageIcon2 />
            </FormLabel>
            <FormControl
              register={register}
              control={"file"}
              id="image"
              size={"lg"}
              name={"thumbnail"}
              label={""}
              error={errors.thumbnail?.message}
              display="none"
            />
            {thumbnailWatchValue && (
              <>
                <Image
                  src={
                    typeof thumbnailWatchValue === "string" &&
                    isValidURL(thumbnailWatchValue)
                      ? thumbnailWatchValue
                      : URL.createObjectURL(
                          thumbnailWatchValue[0] as unknown as Blob
                        )
                  }
                  width="40px"
                  height="40px"
                />
              </>
            )}
          </Box>
        </ModalForm>
        <ModalForm
          modalSize={"md"}
          isModalOpen={isDelModalOpen}
          title={"Delete"}
          closeModal={onDelModalClose}
          resetButttonText={"Cancel"}
          submitButtonText={"Yes"}
          submitHandler={
            isFirst
              ? deleteHandleSubmit(
                  () => delId !== undefined && handleDelete(delId)
                )
              : deleteHandleSubmit(
                  () => delId !== undefined && handleDeleteStudent(delId)
                )
          }
        >
          <Text> Are you sure you want to delete?</Text>
        </ModalForm>
      </Flex>
    </>
  );
};

export default NonQuestionnaire;
