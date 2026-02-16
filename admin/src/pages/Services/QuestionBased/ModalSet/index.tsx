import { useDisclosure, Text, Stack } from "@chakra-ui/react";
import { BreadCrumb } from "@sikaai/components/common/breadCrumb";
import ModalForm from "@sikaai/components/common/Modal/Modal";
import DataTable from "@sikaai/components/common/table";
import TableActions from "@sikaai/components/common/table/TableActions";
import FormControl from "@sikaai/components/form/FormControl";
import { NAVIGATION_ROUTES } from "@sikaai/routes/routes.constant";
import {
  useCreateModalSets,
  useDeleteModalSets,
  useGetModalSets,
  useGetModalSetsById,
  useGetSubjectSets,
  useUpdateModalSets,
} from "@sikaai/service/sikaai-modelSet";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useParams } from "react-router-dom";
import { CellProps } from "react-table";
import Skeleton from "@sikaai/components/skeleton";

interface SubjectIdMap {
  [subject: number]: number;
}

const defaultValues = {
  name: "",
};

export interface ModalSetReq {
  name: string;
  [key: string]: string;
}

const ModelSet = () => {
  const {
    service = "",
    serviceId = "",
    course = "",
    courseId = "",
  } = useParams();

  const [searchValue, setSearchValue] = useState("");
  const [deleteId, setDeleteId] = useState("");
  const [isEdit, setEdit] = useState(false);
  const [editId, setEditId] = useState("");
  const [pageParams, setPageParams] = useState({
    page: 1,
    limit: 10,
  });

  const {
    isOpen: isModalOpen,
    onOpen: onModalOpen,
    onClose: onModalClose,
  } = useDisclosure();

  const {
    isOpen: isDeleteModalOpen,
    onOpen: onDeleteModalOpen,
    onClose: onDeleteModalClose,
  } = useDisclosure();

  const encodedService = encodeURIComponent(service);
  const encodedCourse = encodeURIComponent(course);
  // const schema = getModalSetSchema(encodedCourse === "KUUMAT");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    getValues,
  } = useForm({
    defaultValues: defaultValues,
    // resolver: yupResolver(schema),
  });

  console.log(getValues());

  const pageChange = (page: number) => {
    setPageParams({ ...pageParams, page });
  };
  const pageSizeChange = (limit: number) => {
    setPageParams({ ...pageParams, limit, page: 1 });
  };
  // react queries
  const { data: modalSets, isFetching: tableDataFetching } = useGetModalSets({
    course_id: courseId,
    page: pageParams.page,
    page_size: pageParams.limit,
  });
  const { data: courses } = useGetSubjectSets({
    courseId,
  });
  useGetModalSetsById(editId);
  const { mutateAsync: deleteModalSet, isLoading: isDeleteingModal } =
    useDeleteModalSets();
  const { mutateAsync: createModalSet, isLoading } = useCreateModalSets();
  const { data: modalSet, isFetching: isFetchingModalSet } =
    useGetModalSetsById(editId);
  const { mutateAsync: updateModalSet, isLoading: updatingModalSet } =
    useUpdateModalSets();

  const onCloseModal = () => {
    setEdit(false);
    setEditId("");
    onModalClose();
    reset(defaultValues);
  };

  const onSubmitHandler = (data: ModalSetReq) => {
    const requestBody = {
      name: data?.name,
      courseId,
    };

    console.log(data);
    const valuesArray = Object.keys(data)
      .filter(key => key !== "name") // Omit 'name' property
      .map(key => +data[key]); // Map values to array

    if (isEdit) {
      try {
        updateModalSet({
          ...requestBody,
          id: editId,
          new_subject_question_sets: [...valuesArray],
        });

        onCloseModal();
      } catch (e) {
        console.error(e);
      }
    } else {
      try {
        createModalSet({
          ...requestBody,
          subject_question_sets: [...valuesArray],
        });
        onCloseModal();
      } catch (e) {
        console.error(e);
      }
    }
  };

  const columns = useMemo(
    () => [
      {
        Header: "S.N.",
        accessor: (_: any, index: number) =>
          `${(pageParams.page - 1) * pageParams.limit + (index + 1)}.`,
      },
      { Header: "Code", accessor: "code" },
      { Header: "Question Set", accessor: "name" },
      {
        Header: "Upload Date",
        accessor: "created_at",
        Cell: ({ row }: CellProps<{ created_at: string; id: string }>) => {
          const date = row.original?.created_at.substring(0, 10);
          return date;
        },
      },
      {
        Header: "Action",
        Cell: ({ row }: CellProps<{ id: string }>) => {
          const onEdit = () => {
            setEdit(true);
            setEditId(row.original?.id);
            onModalOpen();
          };
          const onDelete = () => {
            setDeleteId(row.original?.id);
            onDeleteModalOpen();
          };
          return (
            <Stack alignItems={"flex-start"}>
              <TableActions onEdit={onEdit} onDelete={onDelete} />;
            </Stack>
          );
        },
      },
    ],
    []
  );

  useEffect(() => {
    if (isEdit && modalSet) {
      const restData = modalSet.subject_question_sets?.reduce(
        (acc: SubjectIdMap, obj) => {
          acc[obj.subject] = obj.id;
          return acc;
        },
        {}
      );
      reset({
        name: modalSet?.name,
        ...restData,
      });
    }
  }, [modalSet]);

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
            route: `${NAVIGATION_ROUTES.MODEL_SET}/${encodedService}/${serviceId}/${encodedCourse}/${courseId}`,
          },
        ]}
      />
      <DataTable
        columns={columns}
        data={modalSets?.results || []}
        btnText={"Create New Model Set"}
        onAction={onModalOpen}
        loading={tableDataFetching}
        searchText={searchValue}
        setSearchValue={setSearchValue}
        paginationProps={{
          queryPageIndex: pageParams.page,
          queryPageSize: pageParams.limit,
          totalCount: modalSets?.count ?? 0,
          pageChange: pageChange,
          pageSizeChange: pageSizeChange,
        }}
      />

      <ModalForm
        title={isEdit ? "Edit Question Set" : "Create New Model Set"}
        isModalOpen={isModalOpen}
        closeModal={onCloseModal}
        resetButttonText={"Cancel"}
        submitButtonText={isEdit ? "Update" : "Create"}
        isLoading={isLoading || updatingModalSet}
        submitHandler={handleSubmit(onSubmitHandler)}
      >
        {isFetchingModalSet ? (
          <Skeleton count={5} height={"40px"} />
        ) : (
          <>
            <FormControl
              control="input"
              label={"Model Question Set Name"}
              name={"name"}
              placeholder={"Name of model set"}
              register={register}
              error={errors?.name?.message || ""}
              isRequired
            />
            {courses?.subjects?.map(e => (
              <FormControl
                key={e.id}
                control="select"
                options={
                  e.subject_question_sets.map(item => {
                    return { label: item.name, value: item.id };
                  }) || []
                }
                label={`Choose among ${e.name}`}
                name={`${e.id}`}
                placeholder={"Choose question set"}
                register={register}
                required
              />
            ))}
          </>
        )}
      </ModalForm>

      <ModalForm
        title={"Delete"}
        isModalOpen={isDeleteModalOpen}
        isLoading={isDeleteingModal}
        submitButtonText={"Delete"}
        resetButttonText={"Cancel"}
        submitHandler={() => {
          deleteModalSet(deleteId);
          onDeleteModalClose();
        }}
        closeModal={onDeleteModalClose}
        modalSize={"sm"}
      >
        <Text>Are you sure you want to delete?</Text>
      </ModalForm>
    </>
  );
};

export default ModelSet;
