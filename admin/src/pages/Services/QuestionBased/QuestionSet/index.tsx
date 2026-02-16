// QUESTION SET === SUBJECT SET
import { Stack, Text, useDisclosure } from "@chakra-ui/react";
import { BreadCrumb } from "@sikaai/components/common/breadCrumb";
import ModalForm from "@sikaai/components/common/Modal/Modal";
import DataTable from "@sikaai/components/common/table";
import TableActions from "@sikaai/components/common/table/TableActions";
import FormControl from "@sikaai/components/form/FormControl";
import { NAVIGATION_ROUTES } from "@sikaai/routes/routes.constant";
import { toastSuccess } from "@sikaai/service/service-toast";
import {
  useCreateQuestionSet,
  useDeleteQuestionSet,
  useGetQuestionSet,
  useGetQuestionSetById,
  useUpdateQuestionSet,
} from "@sikaai/service/sikaai-question";
import httpStatus from "http-status";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { CellProps } from "react-table";
import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

const defaultValues = {
  name: "",
};

const validationSchema = Yup.object({
  name: Yup.string().required("This field is required."),
});

const QuestionSet = () => {
  const [isEdit, setEdit] = useState(false);
  const [questionSetId, setQuestionSetId] = useState("");
  const [delId, setDelId] = useState("");
  const [pageParams, setPageParams] = useState({
    search: "",
    page: 1,
    limit: 10,
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: defaultValues,
    resolver: yupResolver(validationSchema),
  });

  const { handleSubmit: deleteHandleSubmit } = useForm();

  const navigate = useNavigate();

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

  // Breadcrumb data
  const {
    service = "",
    serviceId = "",
    course = "",
    courseId = "",
    subject = "",
    subjectId = "",
  } = useParams();

  const encodedService = encodeURIComponent(service);
  const encodedCourse = encodeURIComponent(course);
  // Breadcrumb data ends

  const pageChange = (page: number) => {
    setPageParams({ ...pageParams, page });
  };
  const pageSizeChange = (limit: number) => {
    setPageParams({ ...pageParams, limit, page: 1 });
  };

  //react query start

  // React queries
  const { mutateAsync: createQuestionSet, isLoading: isCreatingQuestionSet } =
    useCreateQuestionSet();
  const { data: tableData, isFetching } = useGetQuestionSet({
    search: pageParams.search,
    subjectId: subjectId,
    page: pageParams.page,
    page_size: pageParams.limit,
  });
  const { data: questionSet } = useGetQuestionSetById({ id: questionSetId });
  const { mutateAsync: updateQuestionSet, isLoading: isUpdatingQuestionSet } =
    useUpdateQuestionSet();
  const { mutateAsync: deleteQuestionSet } = useDeleteQuestionSet();
  // React queries end

  const columns = useMemo(
    () => [
      {
        Header: "S.N.",
        accessor: (_: any, index: number) =>
          `${(pageParams.page - 1) * pageParams.limit + (index + 1)}.`,
      },
      {
        Header: "Question Set",
        accessor: "name",
      },

      {
        Header: "Upload Date",
        accessor: "created_at",
        Cell: ({ row }: CellProps<{ created_at: string }>) => {
          const date = row.original?.created_at.substring(0, 10);
          return date;
        },
      },
      {
        Header: "Action",
        Cell: ({ row }: CellProps<{ id: string; name: string }>) => {
          const onView = () => {
            const encodedName = encodeURIComponent(row.original?.name);
            navigate(
              `${NAVIGATION_ROUTES.VIEW_QUESTION_SET}/${encodedService}/${serviceId}/${encodedCourse}/${courseId}/${subject}/${subjectId}/${encodedName}/${row.original?.id}`
            );
          };
          const onEdit = () => {
            setEdit(true);
            setQuestionSetId(row.original?.id);
            onModalOpen();
          };
          // const onShowQues = () => {
          //   navigate(
          //     `${NAVIGATION_ROUTES.CREATE_QUESTION_SET}/${row.original?.id}`
          //   );
          // };
          const onDelete = () => {
            onDelModalOpen();
            setDelId(row.original?.id);
          };
          return (
            <Stack alignItems={"flex-start"}>
              <TableActions
                onView={onView}
                onEdit={onEdit}
                // onShowQues={onShowQues}
                onDelete={onDelete}
              />
            </Stack>
          );
        },
      },
    ],
    [pageParams]
  );

  const onModalCloseHandler = () => {
    reset(defaultValues);
    setEdit(false);
    setQuestionSetId("");
    onModalClose();
  };

  const onSubmitHandler = async (questionSetDetails: typeof defaultValues) => {
    if (isEdit) {
      const response = await updateQuestionSet({
        ...questionSetDetails,
        id: questionSetId,
      });
      if (response.status === httpStatus.OK) {
        onModalCloseHandler();
        toastSuccess("Question set updated successfuly");
      }
    } else {
      const response = await createQuestionSet({
        ...questionSetDetails,
        subject_id: subjectId,
      });
      if (response.status === httpStatus.CREATED) {
        onModalCloseHandler();
        toastSuccess("Question set created successfuly");
      }
    }
  };

  useEffect(() => {
    if (isEdit && !!questionSetId) {
      reset({ ...defaultValues, name: questionSet?.name });
    }
  }, [questionSet, isEdit]);

  const handleDelete = async (id: string) => {
    const response = await deleteQuestionSet(id);
    if (response.status === httpStatus.NO_CONTENT) {
      onDelModalClose();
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
            name: service,
            route: `${NAVIGATION_ROUTES.COURSES}/${encodedService}/${serviceId}`,
          },
          {
            name: course,
            route: `${NAVIGATION_ROUTES.SUBJECTS}/${encodedService}/${serviceId}/${encodedCourse}/${courseId}`,
          },
          {
            name: subject,
            route: "",
          },
        ]}
      />

      <DataTable
        isSearch
        data={tableData?.results || []}
        loading={isFetching}
        columns={columns}
        btnText={"Create question Set"}
        onAction={onModalOpen}
        paginationProps={{
          queryPageIndex: pageParams.page,
          queryPageSize: pageParams.limit,
          totalCount: tableData?.count ?? 0,
          pageChange: pageChange,
          pageSizeChange: pageSizeChange,
        }}
        searchText={pageParams.search}
        setSearchValue={searchText =>
          setPageParams({ ...pageParams, search: searchText })
        }
      />

      <ModalForm
        isLoading={isCreatingQuestionSet || isUpdatingQuestionSet}
        isModalOpen={isModalOpen}
        title={isEdit ? "Edit question set" : "Add question set"}
        closeModal={onModalCloseHandler}
        resetButttonText={"Cancel"}
        submitButtonText={isEdit ? "Update" : "Create"}
        submitHandler={handleSubmit(onSubmitHandler)}
      >
        <FormControl
          control="input"
          size="lg"
          register={register}
          name="name"
          placeholder={"Question Set Name"}
          label={"Question Set Name"}
          error={errors?.name?.message ?? ""}
        />
      </ModalForm>

      <ModalForm
        modalSize={"md"}
        isModalOpen={isDelModalOpen}
        title={"Delete"}
        closeModal={onDelModalClose}
        resetButttonText={"Cancel"}
        submitButtonText={"Yes"}
        submitHandler={deleteHandleSubmit(
          () => delId !== undefined && handleDelete(delId)
        )}
      >
        <Text> Are you sure you want to delete?</Text>
      </ModalForm>
    </>
  );
};

export default QuestionSet;
