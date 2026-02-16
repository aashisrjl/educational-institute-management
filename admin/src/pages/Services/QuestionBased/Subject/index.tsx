import { Stack, useDisclosure } from "@chakra-ui/react";
import { BreadCrumb } from "@sikaai/components/common/breadCrumb";
import ModalForm from "@sikaai/components/common/Modal/Modal";
import DataTable from "@sikaai/components/common/table";
import TableActions from "@sikaai/components/common/table/TableActions";
import FormControl from "@sikaai/components/form/FormControl";
import { NAVIGATION_ROUTES } from "@sikaai/routes/routes.constant";
import { useGetSubjects } from "@sikaai/service/sikaai-subjects";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { CellProps } from "react-table";

const Subjects = () => {
  const [searchValue, setSearchValue] = useState("");
  const {
    register,
    reset,
    formState: { errors },
  } = useForm();
  const navigate = useNavigate();
  const {
    isOpen: isModalOpen,
    // onOpen: onModalOpen,
    onClose: onModalClose,
  } = useDisclosure();

  // const {
  //   isOpen: isStatusOpen,
  //   onOpen: onStatusOpen,
  //   onClose: onStatusClose,
  // } = useDisclosure();

  const {
    service = "",
    course = "",
    serviceId = "",
    courseId = "",
  } = useParams();
  const encodedService = encodeURIComponent(service);
  const encodedCourse = encodeURIComponent(course);

  // react queries
  const { data: tableData = [], isFetching } = useGetSubjects({ courseId });
  // react queries end

  const columns = useMemo(
    () => [
      {
        Header: "S.N.",
        accessor: (_: any, index: number) => `${index + 1}.`,
      },
      {
        Header: "Section",
        accessor: "name",
      },
      // {
      //   Header: "Status",
      //   Cell: () => {
      //     const toggleSwitch = () => {
      //       if (isStatusOpen) {
      //         onStatusClose();
      //       } else {
      //         onStatusOpen();
      //       }
      //     };
      //     return <Switch value={false} toggleSwitch={toggleSwitch} />;
      //   },
      // },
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
        Cell: ({ row }: CellProps<{ id: string; name: string }>) => {
          // const onEdit = () => {
          //   onModalOpen();
          // };
          const onShowQues = () => {
            const encodedName = encodeURIComponent(row.original?.name);
            navigate(
              `${NAVIGATION_ROUTES.QUESTION_SET}/${encodedService}/${serviceId}/${encodedCourse}/${courseId}/${encodedName}/${row.original?.id}`
            );
          };
          // const onDelete = () => {
          //   console.log("here");
          // };
          return (
            <Stack alignItems={"flex-start"}>
              <TableActions
                // onEdit={onEdit}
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
            route: "",
          },
        ]}
      />

      <DataTable
        data={tableData || []}
        columns={columns}
        loading={isFetching}
        searchText={searchValue}
        setSearchValue={setSearchValue}
      />

      <ModalForm
        isModalOpen={isModalOpen}
        title={"Add service"}
        closeModal={() => {
          reset();
          onModalClose();
        }}
        resetButttonText={"Cancel"}
        submitButtonText={"Create"}
      >
        <>
          <FormControl
            control="input"
            size="lg"
            register={register}
            name="name"
            placeholder={"Service Name"}
            label={"Service Name"}
            error={errors?.name?.message ?? ""}
          />
          <FormControl
            control="textArea"
            size="lg"
            register={register}
            name="description"
            placeholder={"Description"}
            label={"Description"}
            error={errors?.description?.message ?? ""}
          />
        </>
      </ModalForm>
    </>
  );
};

export default Subjects;
